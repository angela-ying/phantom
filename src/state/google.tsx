import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { Platform } from 'react-native';

import * as auth from '@/lib/google/auth';
import { syncCalendar } from '@/lib/google/calendar';
import { scanGmail } from '@/lib/google/gmail';
import { googleClient } from '@/lib/google/http';
import { hash } from '@/lib/ids';
import { sortReservations } from '@/lib/trips';
import type { Reservation } from '@/lib/types';
import { useShared } from '@/state/shared';
import { useStore } from '@/state/store';

interface GoogleState {
  account: auth.GoogleAccount | null;
  /** Human-readable progress, e.g. "Reading 12 of 40 emails…". */
  status: string | null;
  error: string | null;
  signIn: () => Promise<void>;
  /** Sign in for shared trips. On the web this skips Gmail; on phones it's signIn. */
  signInToShare: () => Promise<void>;
  signOut: () => Promise<void>;
  scanInbox: (opts?: { full?: boolean }) => Promise<void>;
  syncNow: () => Promise<void>;
}

const GoogleContext = createContext<GoogleState | null>(null);
const request = googleClient(auth.getAccessToken);

/** Demo data stays on the device. */
function syncable(list: Reservation[]): Reservation[] {
  return sortReservations(list.filter((r) => !r.id.startsWith('demo_')));
}

function fingerprint(list: Reservation[]): string {
  return hash(JSON.stringify(list));
}

function message(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

export function GoogleProvider({ children }: { children: ReactNode }) {
  const { state, dispatch, reservationList } = useStore();
  const shared = useShared();
  const [account, setAccount] = useState<auth.GoogleAccount | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const latest = useRef({ state, reservationList });
  useLayoutEffect(() => {
    latest.current = { state, reservationList };
  }, [state, reservationList]);

  useEffect(() => {
    auth.restoreSession().then(setAccount);
  }, []);

  const syncNow = useCallback(async () => {
    const { state: s, reservationList } = latest.current;
    const list = syncable(reservationList);
    setError(null);
    setStatus('Syncing to Google Calendar…');
    try {
      const res = await syncCalendar(
        request,
        list,
        { calendarId: s.calendar.calendarId, previousEventIds: s.calendar.eventIds },
      );
      dispatch({
        type: 'calendarSynced',
        at: Date.now(),
        calendarId: res.calendarId,
        eventIds: res.eventIds,
        syncedHash: fingerprint(list),
      });
    } catch (e) {
      setError(`Calendar sync failed: ${message(e)}`);
    } finally {
      setStatus(null);
    }
  }, [dispatch]);

  const scanInbox = useCallback(
    async (opts: { full?: boolean } = {}) => {
      const s = latest.current.state;
      setError(null);
      setStatus('Searching Gmail for confirmations…');
      try {
        // Incremental scans look back two days before the last scan to be safe.
        const after = !opts.full && s.gmail.lastScanAt ? Math.floor(s.gmail.lastScanAt / 1000) - 2 * 86400 : undefined;
        const res = await scanGmail(request, {
          skipIds: opts.full ? undefined : new Set(s.gmail.scannedIds),
          afterEpochSeconds: after,
          onProgress: (done, total) => setStatus(`Reading ${done} of ${total} emails…`),
        });
        dispatch({ type: 'merge', reservations: res.reservations });
        dispatch({ type: 'gmailScanned', at: Date.now(), ids: res.scannedMessageIds });
      } catch (e) {
        setError(`Gmail scan failed: ${message(e)}`);
      } finally {
        setStatus(null);
      }
    },
    [dispatch],
  );

  const signIn = useCallback(async () => {
    setError(null);
    try {
      const acct = await auth.signIn();
      if (acct) {
        setAccount(acct);
        await scanInbox();
      }
    } catch (e) {
      setError(message(e));
    }
  }, [scanInbox]);

  const signInToShare = useCallback(async () => {
    if (Platform.OS !== 'web') return signIn();
    setError(null);
    try {
      await auth.signInBasic();
    } catch (e) {
      setError(message(e));
      throw e;
    }
  }, [signIn]);

  const signOut = useCallback(async () => {
    await auth.signOut().catch(() => {});
    await shared.signOut().catch(() => {});
    setAccount(null);
  }, [shared]);

  // The same Google account signs in to Firebase, which holds the shared trips.
  const firebaseSignedIn = !!shared.user;
  const signInToFirebase = shared.signInWithGoogle;
  useEffect(() => {
    if (!account?.idToken || firebaseSignedIn) return;
    signInToFirebase(account.idToken).catch((e) => setError(`Couldn’t turn on shared trips: ${message(e)}`));
  }, [account?.idToken, firebaseSignedIn, signInToFirebase]);

  // Keep the calendar in step with reservations (after scans, removals, edits).
  useEffect(() => {
    if (!account || !state.hydrated || !state.calendar.autoSync) return;
    if (fingerprint(syncable(reservationList)) === state.calendar.syncedHash) return;
    const t = setTimeout(() => void syncNow(), 1500);
    return () => clearTimeout(t);
  }, [account, state.hydrated, state.calendar.autoSync, state.calendar.syncedHash, reservationList, syncNow]);

  const value = useMemo(
    () => ({ account, status, error, signIn, signInToShare, signOut, scanInbox, syncNow }),
    [account, status, error, signIn, signInToShare, signOut, scanInbox, syncNow],
  );
  return <GoogleContext.Provider value={value}>{children}</GoogleContext.Provider>;
}

export function useGoogle(): GoogleState {
  const ctx = useContext(GoogleContext);
  if (!ctx) throw new Error('useGoogle must be used inside <GoogleProvider>');
  return ctx;
}
