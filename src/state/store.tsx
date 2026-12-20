import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useReducer, useRef, type ReactNode } from 'react';

import { today } from '@/lib/dates';
import { demoReservations } from '@/lib/demo';
import { inboxItems, type InboxItem } from '@/lib/inbox';
import { mergeReservations } from '@/lib/merge';
import { toTrip } from '@/lib/sync/trip-store';
import { currentOrNextTrip, groupIntoTrips } from '@/lib/trips';
import type { Reservation, Trip } from '@/lib/types';
import { useShared } from '@/state/shared';

const STORAGE_KEY = 'phantom-state-v1';

export interface AppState {
  hydrated: boolean;
  /**
   * Bookings found in this person's Gmail (or the demo). Signed out, they make up the trips
   * on this phone. Signed in, they're private suggestions until added to a shared trip.
   */
  reservations: Record<string, Reservation>;
  /** Reservations the user removed or dismissed; rescans won't bring them back. */
  dismissed: string[];
  tripNames: Record<string, string>;
  selectedTripId?: string;
  gmail: { lastScanAt?: number; scannedIds: string[] };
  calendar: {
    calendarId?: string;
    eventIds: string[];
    lastSyncAt?: number;
    /** Fingerprint of what was last synced, to skip no-op syncs. */
    syncedHash?: string;
    autoSync: boolean;
  };
}

const initialState: AppState = {
  hydrated: false,
  reservations: {},
  dismissed: [],
  tripNames: {},
  gmail: { scannedIds: [] },
  calendar: { eventIds: [], autoSync: true },
};

type Action =
  | { type: 'hydrate'; state: Partial<AppState> }
  | { type: 'merge'; reservations: Reservation[] }
  | { type: 'remove'; id: string }
  | { type: 'renameTrip'; tripId: string; name: string }
  | { type: 'selectTrip'; tripId: string }
  | { type: 'gmailScanned'; at: number; ids: string[] }
  | { type: 'calendarSynced'; at: number; calendarId: string; eventIds: string[]; syncedHash: string }
  | { type: 'setAutoSync'; value: boolean }
  | { type: 'loadDemo' }
  | { type: 'reset' };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'hydrate':
      return { ...state, ...action.state, hydrated: true };
    case 'merge': {
      const { next } = mergeReservations(state.reservations, action.reservations, new Set(state.dismissed));
      return { ...state, reservations: next };
    }
    case 'remove': {
      const { [action.id]: _removed, ...rest } = state.reservations;
      return { ...state, reservations: rest, dismissed: [...new Set([...state.dismissed, action.id])] };
    }
    case 'renameTrip':
      return { ...state, tripNames: { ...state.tripNames, [action.tripId]: action.name } };
    case 'selectTrip':
      return { ...state, selectedTripId: action.tripId };
    case 'gmailScanned':
      return {
        ...state,
        gmail: { lastScanAt: action.at, scannedIds: [...new Set([...state.gmail.scannedIds, ...action.ids])].slice(-5000) },
      };
    case 'calendarSynced':
      return {
        ...state,
        calendar: {
          ...state.calendar,
          calendarId: action.calendarId,
          eventIds: action.eventIds,
          lastSyncAt: action.at,
          syncedHash: action.syncedHash,
        },
      };
    case 'setAutoSync':
      return { ...state, calendar: { ...state.calendar, autoSync: action.value } };
    case 'loadDemo': {
      const { next } = mergeReservations(state.reservations, demoReservations());
      return { ...state, reservations: next };
    }
    case 'reset':
      return { ...initialState, hydrated: true };
  }
}

interface Store {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  /** Signed in: trips are shared through Firebase. Otherwise they live on this phone only. */
  shared: boolean;
  trips: Trip[];
  /** Everything on the trips, by id. */
  reservations: Record<string, Reservation>;
  reservationList: Reservation[];
  selectedTrip?: Trip;
  /** Bookings from your Gmail waiting for you to add them to a trip (signed in only). */
  inbox: InboxItem[];
  /** Take a booking off its trip (for everyone, if the trip is shared). */
  removeReservation: (id: string) => void;
  renameTrip: (tripId: string, name: string) => void;
}

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => dispatch({ type: 'hydrate', state: raw ? JSON.parse(raw) : {} }))
      .catch(() => dispatch({ type: 'hydrate', state: {} }));
  }, []);

  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!state.hydrated) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      const { hydrated: _h, ...persisted } = state;
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(persisted)).catch(() => {});
    }, 300);
  }, [state]);

  const sharedState = useShared();
  const shared = !!sharedState.user;
  const local = useMemo(() => Object.values(state.reservations), [state.reservations]);
  const sharedById = useMemo(
    () => Object.fromEntries(sharedState.trips.flatMap((t) => t.reservations.map((r) => [r.reservation.id, r.reservation]))),
    [sharedState.trips],
  );
  const reservations = shared ? sharedById : state.reservations;
  const reservationList = useMemo(() => (shared ? Object.values(sharedById) : local), [shared, sharedById, local]);
  const trips = useMemo(
    () =>
      shared
        ? sharedState.trips.map(toTrip).filter((t): t is Trip => !!t)
        : groupIntoTrips(local, state.tripNames),
    [shared, sharedState.trips, local, state.tripNames],
  );
  const inbox = useMemo(
    () => (shared ? inboxItems(local, trips, new Set(state.dismissed)) : []),
    [shared, local, trips, state.dismissed],
  );
  const selectedTrip = useMemo(
    () => trips.find((t) => t.id === state.selectedTripId) ?? currentOrNextTrip(trips, today()),
    [trips, state.selectedTripId],
  );

  const value = useMemo<Store>(() => {
    const tripWith = (id: string) => sharedState.trips.find((t) => t.reservations.some((r) => r.reservation.id === id));
    return {
      state,
      dispatch,
      shared,
      trips,
      reservations,
      reservationList,
      selectedTrip,
      inbox,
      removeReservation(id) {
        const t = shared ? tripWith(id) : undefined;
        if (t && sharedState.store) sharedState.store.removeReservation(t.id, id).catch(() => {});
        else dispatch({ type: 'remove', id });
      },
      renameTrip(tripId, name) {
        if (shared && sharedState.store) sharedState.store.renameTrip(tripId, name).catch(() => {});
        else dispatch({ type: 'renameTrip', tripId, name });
      },
    };
  }, [state, shared, trips, reservations, reservationList, selectedTrip, inbox, sharedState.trips, sharedState.store]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}
