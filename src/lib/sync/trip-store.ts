/**
 * Shared trips in Firestore. Written against the modular Firestore API, which both
 * React Native Firebase (in the app) and the Firebase JS SDK (in emulator tests)
 * provide, so the same code runs in both.
 *
 * Writes resolve when the server confirms them; while offline they apply to the
 * local cache at once and sync later, so callers should not block the UI on them.
 */

import { spanOf } from '@/lib/trips';
import type { Reservation, Trip } from '@/lib/types';

/** The modular Firestore functions this module needs (as exported by either SDK). */
export interface FirestoreFns {
  collection(db: any, path: string, ...segments: string[]): any;
  doc(db: any, path: string, ...segments: string[]): any;
  query(ref: any, ...constraints: any[]): any;
  where(field: string, op: any, value: unknown): any;
  onSnapshot(ref: any, options: { includeMetadataChanges: boolean }, onNext: (snap: any) => void, onError?: (e: any) => void): () => void;
  getDocs(ref: any): Promise<any>;
  setDoc(ref: any, data: any): Promise<void>;
  updateDoc(ref: any, data: any): Promise<void>;
  deleteDoc(ref: any): Promise<void>;
  writeBatch(db: any): { set(ref: any, data: any): unknown; delete(ref: any): unknown; commit(): Promise<void> };
  serverTimestamp(): unknown;
  arrayUnion(...v: unknown[]): unknown;
  arrayRemove(...v: unknown[]): unknown;
  deleteField(): unknown;
}

export interface Me {
  uid: string;
  /** Shown to the rest of the group. */
  name: string;
}

export interface TripMember {
  uid: string;
  name: string;
}

export interface SharedReservation {
  reservation: Reservation;
  addedBy: string;
}

export interface SharedTrip {
  id: string;
  name: string;
  owner: string;
  members: TripMember[];
  joinCode: string;
  /** On the trip, soonest first. */
  reservations: SharedReservation[];
  /** Taken off the trip by someone; can be restored. */
  removed: SharedReservation[];
  /** True while this device has changes the server hasn't confirmed (e.g. offline). */
  pendingWrites: boolean;
}

/** Firestore rejects `undefined`; reservations are plain JSON otherwise. */
const plain = <T>(v: T): T => JSON.parse(JSON.stringify(v));

const CODE_ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';
/** An unguessable invite code (10 characters, about 50 bits). */
export function makeCode(randomBytes: (n: number) => Uint8Array, length = 10): string {
  return [...randomBytes(length)].map((b) => CODE_ALPHABET[b % CODE_ALPHABET.length]).join('');
}

/** A link that opens the app's join screen. */
/**
 * The link to share. With the web app's address it's a normal https link that opens
 * on any phone (the web app's Trips tab); otherwise it opens the installed app.
 */
export function inviteLink(trip: Pick<SharedTrip, 'id' | 'joinCode'>, webUrl?: string): string {
  const query = `join=${encodeURIComponent(trip.id)}&code=${encodeURIComponent(trip.joinCode)}`;
  return webUrl ? `${webUrl.replace(/\/+$/, '')}/trips?${query}` : `phantom://join?${query}`;
}

/** The trip and code from an invite link, or from the two values typed in. */
export function parseInvite(text: string): { tripId: string; code: string } | null {
  const m = text.match(/[?&](?:trip|join)=([^&\s]+)&code=([^&\s]+)/);
  if (!m) return null;
  return { tripId: decodeURIComponent(m[1]), code: decodeURIComponent(m[2]) };
}

/** The trip as the timeline needs it, with dates from what's on it; null while it's empty. */
export function toTrip(t: SharedTrip): Trip | null {
  if (!t.reservations.length) return null;
  const spans = t.reservations.map((r) => spanOf(r.reservation));
  return {
    id: t.id,
    name: t.name,
    startDate: spans.map((s) => s.start).sort()[0],
    endDate: spans.map((s) => s.end).sort().pop()!,
    reservationIds: t.reservations.map((r) => r.reservation.id),
  };
}

function readReservation(data: Record<string, unknown>): { item: SharedReservation; removed: boolean } {
  const { addedBy, addedAt: _a, removedAt, removedBy: _r, ...reservation } = data;
  return { item: { reservation: reservation as unknown as Reservation, addedBy: String(addedBy ?? '') }, removed: removedAt != null };
}

export function createTripStore(fs: FirestoreFns, db: unknown, me: Me, randomBytes: (n: number) => Uint8Array) {
  const tripRef = (id: string) => fs.doc(db, 'trips', id);
  const resRef = (tripId: string, id: string) => fs.doc(db, 'trips', tripId, 'reservations', id);
  const resDoc = (r: Reservation) => ({ ...plain(r), addedBy: me.uid, addedAt: fs.serverTimestamp() });

  return {
    /**
     * Start a trip with you as its only member, optionally with its first bookings.
     * Returns its id at once (it's usable offline) and a promise for the server's confirmation.
     */
    createTrip(name: string, first: Reservation[] = []): { id: string; synced: Promise<void> } {
      const id = `t_${makeCode(randomBytes, 16)}`;
      const batch = fs.writeBatch(db);
      batch.set(tripRef(id), {
        name: name.trim().slice(0, 80) || 'Trip',
        owner: me.uid,
        members: [me.uid],
        memberNames: { [me.uid]: me.name },
        joinCode: makeCode(randomBytes),
        createdAt: fs.serverTimestamp(),
      });
      // Writes from one device reach the server in order, so the trip exists before the
      // bookings the rules check membership against. Not awaiting in between keeps this
      // working offline: both land in the local cache now and sync later.
      const created = batch.commit();
      const added = first.length ? this.addReservations(id, first) : Promise.resolve();
      return { id, synced: Promise.all([created, added]).then(() => undefined) };
    },

    /** Add bookings to a trip you're a member of. */
    async addReservations(tripId: string, items: Reservation[]): Promise<void> {
      const batch = fs.writeBatch(db);
      for (const r of items) batch.set(resRef(tripId, r.id), resDoc(r));
      await batch.commit();
    },

    /** Correct a booking, e.g. who's on it. */
    updateReservation(tripId: string, id: string, patch: Partial<Reservation>): Promise<void> {
      const data: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(patch)) data[k] = v === undefined ? fs.deleteField() : plain(v);
      return fs.updateDoc(resRef(tripId, id), data);
    },

    /** Take a booking off the trip for everyone; it can be restored. */
    removeReservation(tripId: string, id: string): Promise<void> {
      return fs.updateDoc(resRef(tripId, id), { removedAt: fs.serverTimestamp(), removedBy: me.uid });
    },

    restoreReservation(tripId: string, id: string): Promise<void> {
      return fs.updateDoc(resRef(tripId, id), { removedAt: fs.deleteField(), removedBy: fs.deleteField() });
    },

    renameTrip(tripId: string, name: string): Promise<void> {
      return fs.updateDoc(tripRef(tripId), { name: name.trim().slice(0, 80) });
    },

    /** Join with an invite. Needs a connection: the server checks the code. */
    joinTrip(tripId: string, code: string): Promise<void> {
      return fs.updateDoc(tripRef(tripId), {
        members: fs.arrayUnion(me.uid),
        [`memberNames.${me.uid}`]: me.name,
        joinedWith: code,
      });
    },

    leaveTrip(tripId: string): Promise<void> {
      return fs.updateDoc(tripRef(tripId), { members: fs.arrayRemove(me.uid), [`memberNames.${me.uid}`]: fs.deleteField() });
    },

    /** Owner only: old invite links stop working. */
    newInviteCode(tripId: string): Promise<void> {
      return fs.updateDoc(tripRef(tripId), { joinCode: makeCode(randomBytes) });
    },

    /** Owner only: deletes the trip and everything on it. */
    async deleteTrip(tripId: string): Promise<void> {
      const snap = await fs.getDocs(fs.collection(db, 'trips', tripId, 'reservations'));
      const batch = fs.writeBatch(db);
      snap.forEach((d: { ref: unknown }) => batch.delete(d.ref));
      batch.delete(tripRef(tripId));
      await batch.commit();
    },

    /**
     * Live view of every trip you're a member of, with its bookings. Calls `onChange`
     * with the full list on every change, including changes made offline.
     */
    watchTrips(onChange: (trips: SharedTrip[]) => void, onError: (e: Error) => void = () => {}): () => void {
      type Entry = { meta?: Omit<SharedTrip, 'reservations' | 'removed' | 'pendingWrites'> & { pending: boolean };
        items: SharedReservation[]; removed: SharedReservation[]; itemsPending: boolean; unsub?: () => void; listen?: () => void; retry?: ReturnType<typeof setTimeout>; loaded: boolean };
      const entries = new Map<string, Entry>();
      const emit = () => {
        const out: SharedTrip[] = [];
        for (const [id, e] of entries) {
          if (!e.meta || !e.loaded) continue;
          const { pending, ...meta } = e.meta;
          const bySoonest = (a: SharedReservation, b: SharedReservation) => a.reservation.start.local.localeCompare(b.reservation.start.local);
          out.push({ ...meta, id, reservations: [...e.items].sort(bySoonest), removed: [...e.removed].sort(bySoonest), pendingWrites: pending || e.itemsPending });
        }
        onChange(out.sort((a, b) => (toTrip(a)?.startDate ?? '9999').localeCompare(toTrip(b)?.startDate ?? '9999')));
      };

      const tripsQuery = fs.query(fs.collection(db, 'trips'), fs.where('members', 'array-contains', me.uid));
      // Metadata changes too, to hear when the server confirms a trip created on this device.
      const unsubTrips = fs.onSnapshot(tripsQuery, { includeMetadataChanges: true }, (snap) => {
        const seen = new Set<string>();
        snap.forEach((d: { id: string; data(): Record<string, unknown>; metadata?: { hasPendingWrites: boolean } }) => {
          seen.add(d.id);
          const data = d.data();
          const names = (data.memberNames ?? {}) as Record<string, string>;
          const memberIds = (data.members ?? []) as string[];
          let e = entries.get(d.id);
          if (!e) {
            e = { items: [], removed: [], itemsPending: false, loaded: false };
            entries.set(d.id, e);
            const entry = e, tripId = d.id;
            let attempts = 0;
            const listen = () => {
              entry.unsub = fs.onSnapshot(fs.collection(db, 'trips', tripId, 'reservations'), { includeMetadataChanges: false }, (rs) => {
                attempts = 0;
                entry.items = [];
                entry.removed = [];
                rs.forEach((x: { data(): Record<string, unknown> }) => {
                  const { item, removed } = readReservation(x.data());
                  (removed ? entry.removed : entry.items).push(item);
                });
                entry.itemsPending = !!rs.metadata?.hasPendingWrites;
                entry.loaded = true;
                emit();
              }, () => {
                // Usually a trip created on this device that the server hasn't received yet: its
                // bookings can't be read from the server until it has. We listen again as soon as
                // the server confirms the trip (below), with a slower timed retry as a fallback.
                entry.unsub = undefined;
                if (entries.get(tripId) === entry && attempts++ < 6) entry.retry = setTimeout(listen, Math.min(60000, 2000 * 2 ** attempts));
              });
            };
            entry.listen = listen;
            listen();
          }
          if (!e.unsub && !d.metadata?.hasPendingWrites) {
            clearTimeout(e.retry);
            e.listen?.();
          }
          e.meta = {
            id: d.id,
            name: String(data.name ?? 'Trip'),
            owner: String(data.owner ?? ''),
            members: memberIds.map((uid) => ({ uid, name: names[uid] ?? 'Someone' })),
            joinCode: String(data.joinCode ?? ''),
            pending: !!d.metadata?.hasPendingWrites,
          };
        });
        for (const [id, e] of entries) {
          if (!seen.has(id)) {
            e.unsub?.();
            clearTimeout(e.retry);
            entries.delete(id);
          }
        }
        emit();
      }, onError);

      return () => {
        unsubTrips();
        for (const e of entries.values()) {
          e.unsub?.();
          clearTimeout(e.retry);
        }
        entries.clear();
      };
    },
  };
}

export type TripStore = ReturnType<typeof createTripStore>;
