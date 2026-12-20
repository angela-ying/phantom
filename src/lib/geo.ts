/**
 * Turns a timeline day into an ordered list of map stops: where you woke up,
 * everything planned that day in order, and where you sleep tonight.
 */

import type { Place, Reservation, ReservationKind, TimelineDay } from '@/lib/types';

export interface Stop {
  key: string;
  reservationId: string;
  kind: ReservationKind;
  name: string;
  /** "HH:mm" when the stop has a fixed time. */
  time?: string;
  /** The night's lodging (start or end of the day). */
  isStay?: boolean;
  lat: number;
  lng: number;
}

type Located = Place & { lat: number; lng: number };
const located = (p?: Place): p is Located => typeof p?.lat === 'number' && typeof p?.lng === 'number';

/** Great-circle distance in km. */
export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

export function routeKm(stops: Stop[]): number {
  let km = 0;
  for (let i = 1; i < stops.length; i++) km += distanceKm(stops[i - 1], stops[i]);
  return km;
}

export function dayStops(days: TimelineDay[], index: number, reservations: Reservation[]): Stop[] {
  const day = days[index];
  const byId = new Map(reservations.map((r) => [r.id, r]));
  const out: Stop[] = [];
  const push = (s: Omit<Stop, 'lat' | 'lng'>, p?: Place) => {
    if (!located(p)) return;
    const prev = out[out.length - 1];
    // Collapse consecutive stops at the same spot (e.g. wake up at, then check out of, a hotel).
    if (prev && distanceKm(prev, p) < 0.05) {
      if (s.time && !prev.time) prev.time = s.time;
      return;
    }
    out.push({ ...s, lat: p.lat, lng: p.lng });
  };

  const lastNight = index > 0 ? days[index - 1].stay : undefined;
  if (lastNight) {
    push({ key: `${lastNight.id}:wake`, reservationId: lastNight.id, kind: 'lodging', name: lastNight.title, isStay: true }, lastNight.place);
  }

  for (const e of day.entries) {
    const r = byId.get(e.reservationId);
    if (!r) continue;
    const base = { key: e.key, reservationId: r.id, kind: r.kind, time: e.time };
    switch (r.kind) {
      case 'flight':
      case 'train': {
        const arrivesSameDay = !day.entries.some((x) => x.reservationId === r.id && x.key.endsWith(':end'));
        if (e.key.endsWith(':start')) {
          push({ ...base, name: r.departure.name ?? r.departure.code ?? r.title }, r.departure);
          if (arrivesSameDay) {
            push({ ...base, key: `${r.id}:arrive`, time: undefined, name: r.arrival.name ?? r.arrival.code ?? r.title }, r.arrival);
          }
        } else {
          push({ ...base, name: r.arrival.name ?? r.arrival.code ?? r.title }, r.arrival);
        }
        break;
      }
      case 'lodging':
        push({ ...base, name: r.title, isStay: true }, r.place);
        break;
      case 'car':
        push({ ...base, name: r.title }, e.key.endsWith(':end') ? (r.dropoff ?? r.pickup) : r.pickup);
        break;
      case 'sights':
        r.sights.forEach((s, i) => push({ ...base, key: `${r.id}:${s.id}`, time: i === 0 ? e.time : undefined, name: s.name }, s.place));
        break;
      default:
        push({ ...base, name: r.title }, r.place);
    }
  }

  if (day.stay) {
    push({ key: `${day.stay.id}:night`, reservationId: day.stay.id, kind: 'lodging', name: day.stay.title, isStay: true }, day.stay.place);
  }
  return out;
}

/** Google Maps directions through every stop, in order. */
export function directionsUrl(stops: Stop[]): string | undefined {
  if (stops.length < 2) return undefined;
  return `https://www.google.com/maps/dir/${stops.map((s) => `${s.lat.toFixed(5)},${s.lng.toFixed(5)}`).join('/')}`;
}
