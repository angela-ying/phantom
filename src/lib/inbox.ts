/**
 * Bookings found in someone's Gmail are suggestions, private to them, until they
 * explicitly add one to a trip (their own or a group trip they've joined).
 */

import { addDays } from '@/lib/dates';
import { spanOf } from '@/lib/trips';
import type { Reservation, Trip } from '@/lib/types';

/** How far outside a trip's dates a booking can fall and still look like part of it. */
const NEAR_DAYS = 1;

export interface InboxItem {
  reservation: Reservation;
  /** The trip it most likely belongs to, by dates; undefined means it would start a new trip. */
  trip?: Trip;
}

/** Days of overlap between a booking and a trip, counting the margin; 0 if none. */
function overlap(r: Reservation, t: Trip): number {
  const s = spanOf(r);
  const from = s.start > addDays(t.startDate, -NEAR_DAYS) ? s.start : addDays(t.startDate, -NEAR_DAYS);
  const to = s.end < addDays(t.endDate, NEAR_DAYS) ? s.end : addDays(t.endDate, NEAR_DAYS);
  return from <= to ? Math.round((Date.parse(to) - Date.parse(from)) / 864e5) + 1 : 0;
}

export function suggestTrip(r: Reservation, trips: Trip[]): Trip | undefined {
  let best: Trip | undefined;
  let score = 0;
  for (const t of trips) {
    const o = overlap(r, t);
    if (o > score) { best = t; score = o; }
  }
  return best;
}

/**
 * What still needs a decision: imported, not yet added to any trip and not dismissed,
 * each with the trip it looks like part of. Soonest first.
 */
export function inboxItems(imported: Reservation[], trips: Trip[], dismissed: Set<string> = new Set()): InboxItem[] {
  const inTrips = new Set(trips.flatMap((t) => t.reservationIds));
  return imported
    .filter((r) => !inTrips.has(r.id) && !dismissed.has(r.id))
    .sort((a, b) => a.start.local.localeCompare(b.start.local))
    .map((reservation) => ({ reservation, trip: suggestTrip(reservation, trips) }));
}

/**
 * The booking as it goes onto a trip. A flight or train with no passenger names is
 * taken to be for the person adding it; hotels and tours stay shared by everyone.
 */
export function acceptReservation(r: Reservation, me: string): Reservation {
  if ((r.kind === 'flight' || r.kind === 'train') && !r.travelers?.length) return { ...r, travelers: [me] };
  return r;
}
