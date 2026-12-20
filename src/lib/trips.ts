/**
 * Groups reservations into trips: anything that overlaps or sits within a day
 * of another reservation belongs to the same trip.
 */

import { airportCity } from '@/lib/airports';
import { addDays, datePart, daysBetween } from '@/lib/dates';
import { hash } from '@/lib/ids';
import type { Place, Reservation, Trip } from '@/lib/types';

/** Gap (in days) allowed between consecutive items of one trip. */
const MAX_GAP_DAYS = 1;

export function spanOf(r: Reservation): { start: string; end: string } {
  const start = datePart(r.start.local);
  const end = r.end ? datePart(r.end.local) : start;
  return { start, end: end < start ? start : end };
}

export function sortReservations(list: Reservation[]): Reservation[] {
  return [...list].sort((a, b) => a.start.local.localeCompare(b.start.local) || a.id.localeCompare(b.id));
}

export function groupIntoTrips(
  reservations: Reservation[],
  nameOverrides: Record<string, string> = {},
): Trip[] {
  const sorted = sortReservations(reservations);
  const clusters: { start: string; end: string; items: Reservation[] }[] = [];

  for (const r of sorted) {
    const span = spanOf(r);
    const last = clusters[clusters.length - 1];
    if (last && span.start <= addDays(last.end, MAX_GAP_DAYS)) {
      last.items.push(r);
      if (span.end > last.end) last.end = span.end;
    } else {
      clusters.push({ ...span, items: [r] });
    }
  }

  return clusters.map((c) => {
    const id = `trip_${hash(c.items[0].id)}`;
    return {
      id,
      name: nameOverrides[id] ?? nameTrip(c.items),
      startDate: c.start,
      endDate: c.end,
      reservationIds: c.items.map((r) => r.id),
    };
  });
}

function cityOf(p?: Place): string | undefined {
  return p?.city ?? airportCity(p?.code) ?? undefined;
}

/** "Lisbon", "Lisbon & Porto", or a fallback from the first item. */
export function nameTrip(items: Reservation[]): string {
  // Prefer lodging cities, weighted by nights, in order of first appearance.
  const nights = new Map<string, number>();
  for (const r of items) {
    if (r.kind !== 'lodging') continue;
    const city = cityOf(r.place);
    if (!city) continue;
    const n = Math.max(1, daysBetween(datePart(r.start.local), datePart(r.end.local)));
    nights.set(city, (nights.get(city) ?? 0) + n);
  }
  if (nights.size) {
    const cities = [...nights.keys()];
    if (cities.length === 1) return cities[0];
    const top = [...nights.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([c]) => c);
    // Keep chronological order of the two most-stayed cities.
    top.sort((a, b) => cities.indexOf(a) - cities.indexOf(b));
    return top.join(' & ');
  }

  // Otherwise, where does the first flight or train go?
  const firstLeg = items.find((r) => r.kind === 'flight' || r.kind === 'train');
  if (firstLeg && (firstLeg.kind === 'flight' || firstLeg.kind === 'train')) {
    const city = cityOf(firstLeg.arrival) ?? firstLeg.arrival.name ?? firstLeg.arrival.code;
    if (city) return city;
  }

  const lodging = items.find((r) => r.kind === 'lodging');
  if (lodging) return lodging.title;
  return items[0].title;
}

/** The trip happening today, else the next upcoming one, else the latest past one. */
export function currentOrNextTrip(trips: Trip[], todayDate: string): Trip | undefined {
  return (
    trips.find((t) => t.startDate <= todayDate && todayDate <= t.endDate) ??
    trips.find((t) => t.startDate > todayDate) ??
    trips[trips.length - 1]
  );
}
