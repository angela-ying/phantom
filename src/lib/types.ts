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
  | 'sights'
  | 'other';

export interface Place {
  name?: string;
  address?: string;
  city?: string;
  /** IATA code for airports. */
  code?: string;
  /** Coordinates, when known, for the map view. */
  lat?: number;
  lng?: number;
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
  /**
   * Who this booking is for, as named on the confirmation (airline passengers).
   * Empty or missing means everyone on the trip, as with a shared hotel.
   */
  travelers?: string[];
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

/** Part of the day a flexible plan is scheduled for. */
/** Rough timing for a sights plan; 'anytime' is an area to explore with no set slot. */
export type DayPart = 'anytime' | 'morning' | 'afternoon' | 'evening' | 'full-day';

/** Reading material for a sight, like a walking-tour guide. */
export interface SightGuide {
  /** One line on why it matters. */
  blurb: string;
  /** A few short paragraphs of history to read on the spot. */
  story: string[];
  /** Details worth looking for while you're there. */
  lookFor?: string[];
  tip?: string;
  /** Typical time spent there. */
  visitMinutes?: number;
}

export interface Sight {
  id: string;
  name: string;
  place?: Place;
  done?: boolean;
  notes?: string;
  guide?: SightGuide;
}

/**
 * One or more sights to see together. Either at a fixed time (`start.local`
 * has a time) or loosely in a part of the day (`start.local` is a date and
 * `part` is set), e.g. "Belém, full day" or "Old town, morning, ~3 h".
 */
export interface SightsPlan extends BaseReservation {
  kind: 'sights';
  part?: DayPart;
  durationHours?: number;
  sights: Sight[];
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
  | SightsPlan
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
  /** For flexible sights plans: the part of the day they're planned for. */
  part?: DayPart;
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
