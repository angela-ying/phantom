/**
 * Group trips in Firestore, for whoever is signed in. Bookings found in Gmail stay
 * in the local store as private suggestions until someone adds them here.
 */

import Constants from 'expo-constants';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { acceptReservation } from '@/lib/inbox';
import { nameTrip } from '@/lib/trips';
import { inviteLink, type SharedTrip, type TripStore } from '@/lib/sync/trip-store';
import type { Reservation } from '@/lib/types';
import {
  onUserChanged,
  signInForTesting,
  signInWithGoogle,
  signOutOfFirebase,
  tripStoreFor,
  type FirebaseUser,
} from '@/services/firebase';

export interface SharedState {
  /** Signed in to Firebase; trips are shared and synced. */
  user: FirebaseUser | null;
  /** False until the first answer from Firebase (signed in or not) and, if signed in, the first trip list. */
  ready: boolean;
  trips: SharedTrip[];
  error: string | null;
  signInWithGoogle: (idToken: string) => Promise<void>;
  signInForTesting: (name: string) => Promise<void>;
  signOut: () => Promise<void>;
  /** Add a booking from your Gmail to a trip (or start a trip with it). Returns the trip id. */
  addToTrip: (r: Reservation, tripId?: string) => Promise<string>;
  join: (tripId: string, code: string) => Promise<void>;
  inviteLink: (tripId: string) => string | null;
  /** The store for everything else (rename, remove, restore, who's on it, leave). */
  store: TripStore | null;
}

const WEB_URL = (Constants.expoConfig?.extra as { webUrl?: string } | undefined)?.webUrl;

const SharedContext = createContext<SharedState | null>(null);

const displayName = (u: FirebaseUser) => u.displayName || u.email?.split('@')[0] || 'Traveller';

export function SharedProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [authKnown, setAuthKnown] = useState(false);
  // Tagged with whose they are, so a different sign-in never shows the last person's trips.
  const [snapshot, setSnapshot] = useState<{ uid: string; trips: SharedTrip[] } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(
    () =>
      onUserChanged((u) => {
        setUser(u);
        setAuthKnown(true);
      }),
    [],
  );

  const store = useMemo(() => (user ? tripStoreFor({ uid: user.uid, name: displayName(user) }) : null), [user]);

  useEffect(() => {
    if (!store || !user) return;
    const uid = user.uid;
    return store.watchTrips(
      (trips) => {
        setSnapshot({ uid, trips });
        setError(null);
      },
      (e) => setError(e.message),
    );
  }, [store, user]);

  const current = user && snapshot?.uid === user.uid ? snapshot : null;
  const trips = useMemo(() => current?.trips ?? [], [current]);
  const tripsLoaded = !!current;

  const value = useMemo<SharedState>(() => {
    const need = () => {
      if (!store || !user) throw new Error('Sign in to share trips.');
      return { store, me: displayName(user) };
    };
    return {
      user,
      ready: authKnown && (!user || tripsLoaded),
      trips,
      error,
      store,
      signInWithGoogle,
      signInForTesting,
      signOut: signOutOfFirebase,
      async addToTrip(r, tripId) {
        const { store: s, me } = need();
        const item = acceptReservation(r, me);
        // Not awaited past the local write: offline, this syncs when back online.
        if (tripId) {
          s.addReservations(tripId, [item]).catch((e: Error) => setError(e.message));
          return tripId;
        }
        const { id, synced } = s.createTrip(nameTrip([r]), [item]);
        synced.catch((e: Error) => setError(e.message));
        return id;
      },
      async join(tripId, code) {
        await need().store.joinTrip(tripId, code);
      },
      inviteLink(tripId) {
        const t = trips.find((x) => x.id === tripId);
        return t ? inviteLink(t, WEB_URL) : null;
      },
    };
  }, [user, authKnown, tripsLoaded, trips, error, store]);

  return <SharedContext.Provider value={value}>{children}</SharedContext.Provider>;
}

export function useShared(): SharedState {
  const ctx = useContext(SharedContext);
  if (!ctx) throw new Error('useShared must be used inside <SharedProvider>');
  return ctx;
}
