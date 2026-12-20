/**
 * Core domain model.
 *
 * Times are stored as *local wall-clock* strings ("2027-03-14T15:30") in the
 * time zone of the place the event happens, because that is how travellers
 * think about them ("check-in is at 3pm in Lisbon"). When we know the UTC
 * offset or IANA zone we keep it alongside so calendar sync can be exact.
 */

export type ReservationKind =
  | 'flight'
  | 'lodging'
  | 'activity'
  | 'restaurant'
  | 'car'
  | 'train'
  | 'other';

export interface Place {
  name?: string;
  address?: string;
  city?: string;
  /** IATA code for airports. */
  code?: string;
}

export interface LocalTime {
  /** "YYYY-MM-DDTHH:mm" or "YYYY-MM-DD" when only a date is known. */
  local: string;
  /** UTC offset like "+01:00", if the source gave one. */
  offset?: string;
  /** IANA zone like "Europe/Lisbon", if known. */
  timeZone?: string;
}

export interface EmailSource {
  messageId: string;
  subject?: string;
  from?: string;
  receivedAt?: string;
}

interface BaseReservation {
  id: string;
  kind: ReservationKind;
  title: string;
  start: LocalTime;
  end?: LocalTime;
  confirmation?: string;
  provider?: string;
  notes?: string;
  source?: EmailSource;
  /** How the item was extracted; heuristic items should be reviewed. */
  confidence: 'structured' | 'heuristic' | 'manual';
}

export interface FlightReservation extends BaseReservation {
  kind: 'flight';
  airline?: string;
  flightNumber?: string;
  departure: Place;
  arrival: Place;
  seat?: string;
}

export interface LodgingReservation extends BaseReservation {
  kind: 'lodging';
  /** Check-in; end is check-out. */
  end: LocalTime;
  place: Place;
}

export interface CarReservation extends BaseReservation {
  kind: 'car';
  pickup: Place;
  dropoff?: Place;
}

export interface TrainReservation extends BaseReservation {
  kind: 'train';
  departure: Place;
  arrival: Place;
  trainNumber?: string;
}

export interface GenericReservation extends BaseReservation {
  kind: 'activity' | 'restaurant' | 'other';
  place?: Place;
}

export type Reservation =
  | FlightReservation
  | LodgingReservation
  | CarReservation
  | TrainReservation
  | GenericReservation;

export interface Trip {
  id: string;
  name: string;
  /** "YYYY-MM-DD" inclusive. */
  startDate: string;
  endDate: string;
  reservationIds: string[];
}

/** One row in a day of the timeline. */
export interface TimelineEntry {
  key: string;
  reservationId: string;
  kind: ReservationKind;
  /** What happens at this moment, e.g. "Check in", "Depart", "Pick up car". */
  label: string;
  title: string;
  /** "HH:mm", or undefined for all-day / unknown time. */
  time?: string;
  subtitle?: string;
}

export interface TimelineDay {
  date: string;
  /** Where you sleep tonight; undefined if nothing is booked. */
  stay?: LodgingReservation;
  /** True when the night is not covered by lodging or an overnight journey. */
  missingStay: boolean;
  /** True when you're in transit overnight (red-eye flight, sleeper train). */
  overnightTransit?: FlightReservation | TrainReservation;
  entries: TimelineEntry[];
}
