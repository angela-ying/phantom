import { cityKey } from './areas';
import { airportCity } from './airports';
import { datePart } from './dates';
import { isFor, tripPeople } from './people';
import type { Reservation, TimelineDay } from './types';

/** Something about a trip that looks incomplete and is worth sorting out. */
export type TripCheck =
  | { kind: 'no-stay'; dayIndex: number; dates: string[]; city?: string }
  | { kind: 'no-transfer'; dayIndex: number; date: string; from: string; to: string }
  | { kind: 'review'; dayIndex: number; reservationId: string; title: string }
  | { kind: 'no-flight'; dayIndex: number; person: string };

const dayOf = (days: TimelineDay[], date: string) => {
  const i = days.findIndex((d) => d.date === date);
  return i < 0 ? 0 : i;
};

/**
 * Gaps a traveller would want flagged: nights with nowhere to sleep, moves between
 * cities with no flight, train or car to get there, and bookings read from email
 * with low confidence. Runs on the device; no network or AI.
 */
export function tripChecks(days: TimelineDay[], reservations: Reservation[]): TripCheck[] {
  const ids = new Set(days.flatMap((d) => d.entries.map((e) => e.reservationId)));
  const items = reservations.filter((r) => ids.has(r.id));
  const legs = items.filter((r) => r.kind === 'flight' || r.kind === 'train');
  const cars = items.filter((r) => r.kind === 'car');
  const out: TripCheck[] = [];

  const arrivalCity = (date: string): string | undefined => {
    for (const r of [...legs].reverse()) {
      if (r.kind !== 'flight' && r.kind !== 'train') continue;
      if (datePart((r.end ?? r.start).local) !== date) continue;
      return r.arrival.city ?? airportCity(r.arrival.code);
    }
    return undefined;
  };
  const lastStayCity = (i: number) => {
    for (let j = i - 1; j >= 0; j--) if (days[j].stay) return days[j].stay!.place.city;
    return undefined;
  };

  // Nights with nowhere to sleep, grouped into runs.
  for (let i = 0; i < days.length; i++) {
    if (!days[i].missingStay) continue;
    const start = i;
    let city: string | undefined;
    for (let j = i; j < days.length && days[j].missingStay; j++) {
      city = arrivalCity(days[j].date) ?? city;
      i = j;
    }
    city ??= lastStayCity(start) ?? days.slice(i + 1).find((d) => d.stay)?.stay?.place.city;
    out.push({ kind: 'no-stay', dayIndex: start, dates: days.slice(start, i + 1).map((d) => d.date), city });
  }

  // A different city tonight than last night, with nothing booked to get there.
  let prev: string | undefined;
  for (let i = 0; i < days.length; i++) {
    const city = days[i].stay?.place.city;
    if (!city) continue;
    if (prev && cityKey(prev) !== cityKey(city)) {
      const date = days[i].date;
      const moving = legs.some((r) => datePart(r.start.local) === date || (r.end && datePart(r.end.local) === date));
      const driving = cars.some((r) => datePart(r.start.local) <= date && date <= datePart((r.end ?? r.start).local));
      if (!moving && !driving) out.push({ kind: 'no-transfer', dayIndex: i, date, from: prev, to: city });
    }
    prev = city;
  }

  // With several travellers, everyone needs a way to get there.
  const people = tripPeople(items);
  if (people.length > 1) {
    for (const person of people) if (!legs.some((r) => isFor(r, person))) out.push({ kind: 'no-flight', dayIndex: 0, person });
  }

  for (const r of items) {
    if (r.confidence !== 'heuristic') continue;
    out.push({ kind: 'review', dayIndex: dayOf(days, datePart(r.start.local)), reservationId: r.id, title: r.title });
  }

  return out.sort((a, b) => a.dayIndex - b.dayIndex);
}
