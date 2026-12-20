import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useReducer, useRef, type ReactNode } from 'react';

import { today } from '@/lib/dates';
import { demoReservations } from '@/lib/demo';
import { mergeReservations } from '@/lib/merge';
import { currentOrNextTrip, groupIntoTrips } from '@/lib/trips';
import type { Reservation, Trip } from '@/lib/types';

const STORAGE_KEY = 'phantom-state-v1';

export interface AppState {
  hydrated: boolean;
  reservations: Record<string, Reservation>;
  /** Reservations the user removed; rescans won't bring them back. */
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
  trips: Trip[];
  reservationList: Reservation[];
  selectedTrip?: Trip;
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

  const reservationList = useMemo(() => Object.values(state.reservations), [state.reservations]);
  const trips = useMemo(() => groupIntoTrips(reservationList, state.tripNames), [reservationList, state.tripNames]);
  const selectedTrip = useMemo(
    () => trips.find((t) => t.id === state.selectedTripId) ?? currentOrNextTrip(trips, today()),
    [trips, state.selectedTripId],
  );

  const value = useMemo(
    () => ({ state, dispatch, trips, reservationList, selectedTrip }),
    [state, trips, reservationList, selectedTrip],
  );
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}
