/**
 * Turns a trip's reservations into a day-by-day timeline: for every date,
 * where you sleep that night and what happens that day, in order.
 */

import { airportCity } from '@/lib/airports';
import { datePart, eachDate, formatTime, timePart } from '@/lib/dates';
import { DAY_PARTS, sightsLabel } from '@/lib/sights';
import { sortReservations } from '@/lib/trips';
import type {
  FlightReservation,
  LodgingReservation,
  Place,
  Reservation,
  TimelineDay,
  TimelineEntry,
  TrainReservation,
  Trip,
} from '@/lib/types';

interface Pending extends TimelineEntry {
  date: string;
  /** Used for ordering when an entry has no explicit time. */
  sortTime: string;
}

function placeLabel(p?: Place): string | undefined {
  if (!p) return undefined;
  if (p.code) {
    const city = p.city ?? airportCity(p.code);
    return city ? `${city} (${p.code})` : p.code;
  }
  return p.name ?? p.city;
}

function entry(
  r: Reservation,
  which: 'start' | 'end',
  label: string,
  subtitle?: string,
  defaultTime = '12:00',
): Pending | undefined {
  const t = which === 'start' ? r.start : r.end;
  if (!t) return undefined;
  const time = timePart(t.local);
  return {
    key: `${r.id}:${which}`,
    reservationId: r.id,
    kind: r.kind,
    label,
    title: r.title,
    time,
    subtitle,
    date: datePart(t.local),
    sortTime: time ?? defaultTime,
  };
}

function entriesFor(r: Reservation): Pending[] {
  const out: (Pending | undefined)[] = [];
  const sameDay = r.end ? datePart(r.end.local) === datePart(r.start.local) : true;

  switch (r.kind) {
    case 'flight':
    case 'train': {
      const from = placeLabel(r.departure);
      const to = placeLabel(r.arrival);
      const arrTime = r.end && timePart(r.end.local);
      // Skip the route when the title already spells it out (e.g. train station names).
      const route = from && r.title.includes(from) ? '' : [from, to].filter(Boolean).join(' → ');
      const arrives = arrTime ? `arrives ${formatTime(arrTime)}${sameDay ? '' : ' next day'}` : undefined;
      out.push(entry(r, 'start', 'Depart', [route, arrives].filter(Boolean).join(' · ') || undefined));
      if (!sameDay) out.push(entry(r, 'end', 'Arrive', to ? `in ${to}` : undefined));
      break;
    }
    case 'lodging': {
      const addr = r.place.address ?? r.place.city;
      out.push(entry(r, 'start', 'Check in', addr, '15:00'));
      out.push(entry(r, 'end', 'Check out', undefined, '11:00'));
      break;
    }
    case 'car': {
      out.push(entry(r, 'start', 'Pick up car', placeLabel(r.pickup)));
      out.push(entry(r, 'end', 'Return car', placeLabel(r.dropoff ?? r.pickup), '18:00'));
      break;
    }
    case 'sights': {
      // Flexible plans sort by the start of their part of the day; full-day and anytime plans lead the day.
      const sortAt = r.part === 'full-day' || r.part === 'anytime' ? '08:00' : r.part ? DAY_PARTS[r.part].start : '12:00';
      const e = entry(r, 'start', sightsLabel(r), r.sights.map((x) => x.name).join(' · ') || undefined, sortAt);
      if (e) out.push({ ...e, part: timePart(r.start.local) ? undefined : r.part });
      break;
    }
    case 'restaurant':
      out.push(entry(r, 'start', mealLabel(timePart(r.start.local)), r.notes ?? r.place?.address, '19:00'));
      break;
    default:
      out.push(entry(r, 'start', r.kind === 'activity' ? 'Activity' : 'Reservation', placeLabel(r.place)));
  }
  return out.filter((e): e is Pending => !!e);
}

function mealLabel(time?: string): string {
  if (!time) return 'Reservation';
  const h = Number(time.slice(0, 2));
  if (h < 11) return 'Breakfast';
  if (h < 16) return 'Lunch';
  return 'Dinner';
}

/** Lodging you are checked into on the night of `date`. */
function stayFor(date: string, lodgings: LodgingReservation[]): LodgingReservation | undefined {
  // If two overlap (e.g. a hotel switch), the most recent check-in wins.
  let found: LodgingReservation | undefined;
  for (const l of lodgings) {
    if (datePart(l.start.local) <= date && date < datePart(l.end.local)) found = l;
  }
  return found;
}

function overnightFor(
  date: string,
  legs: (FlightReservation | TrainReservation)[],
): FlightReservation | TrainReservation | undefined {
  return legs.find((l) => l.end && datePart(l.start.local) <= date && date < datePart(l.end.local));
}

export function buildTimeline(trip: Trip, all: Reservation[]): TimelineDay[] {
  const ids = new Set(trip.reservationIds);
  const items = sortReservations(all.filter((r) => ids.has(r.id)));
  const lodgings = items.filter((r): r is LodgingReservation => r.kind === 'lodging');
  const legs = items.filter((r): r is FlightReservation | TrainReservation => r.kind === 'flight' || r.kind === 'train');

  const byDate = new Map<string, Pending[]>();
  for (const e of items.flatMap(entriesFor)) {
    const list = byDate.get(e.date) ?? [];
    list.push(e);
    byDate.set(e.date, list);
  }

  return eachDate(trip.startDate, trip.endDate).map((date) => {
    const stay = stayFor(date, lodgings);
    const overnightTransit = stay ? undefined : overnightFor(date, legs);
    const entries = (byDate.get(date) ?? [])
      .sort((a, b) => a.sortTime.localeCompare(b.sortTime) || a.key.localeCompare(b.key))
      .map(({ date: _d, sortTime: _s, ...e }) => e);
    return {
      date,
      stay,
      overnightTransit,
      // The final night of a trip is presumably spent at home.
      missingStay: !stay && !overnightTransit && date < trip.endDate,
      entries,
    };
  });
}
