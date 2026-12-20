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

type LatLng = { lat: number; lng: number };

/**
 * The shortest order to visit points, optionally starting from where you are and ending
 * where you go next. Returns indexes into `points`. Small inputs (a day's sights), so it
 * tries every first stop with nearest-neighbour, then untangles crossings (2-opt).
 */
export function bestOrder(points: LatLng[], from?: LatLng, to?: LatLng): number[] {
  const n = points.length;
  if (n < 2) return points.map((_, i) => i);
  const cost = (order: number[]) => {
    let km = from ? distanceKm(from, points[order[0]]) : 0;
    for (let i = 1; i < n; i++) km += distanceKm(points[order[i - 1]], points[order[i]]);
    return km + (to ? distanceKm(points[order[n - 1]], to) : 0);
  };
  let best: number[] = [];
  let bestKm = Infinity;
  for (let first = 0; first < n; first++) {
    const order = [first];
    const left = new Set(points.map((_, i) => i).filter((i) => i !== first));
    while (left.size) {
      const last = points[order[order.length - 1]];
      let next = -1;
      for (const i of left) if (next < 0 || distanceKm(last, points[i]) < distanceKm(last, points[next])) next = i;
      order.push(next);
      left.delete(next);
    }
    for (let improved = true; improved; ) {
      improved = false;
      for (let i = 0; i < n - 1; i++) {
        for (let j = i + 1; j < n; j++) {
          const flipped = [...order.slice(0, i), ...order.slice(i, j + 1).reverse(), ...order.slice(j + 1)];
          if (cost(flipped) < cost(order) - 1e-9) {
            order.splice(0, n, ...flipped);
            improved = true;
          }
        }
      }
    }
    const km = cost(order);
    if (km < bestKm - 1e-9) {
      best = order;
      bestKm = km;
    }
  }
  return best;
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

  // Visit each plan's sights in the shortest order from the stop before to the stop after.
  for (let i = 0; i < out.length; ) {
    let j = i;
    while (j + 1 < out.length && out[j + 1].kind === 'sights' && out[j + 1].reservationId === out[i].reservationId) j++;
    if (out[i].kind === 'sights' && j > i) {
      const group = out.slice(i, j + 1);
      const time = group[0].time;
      group[0].time = undefined;
      const order = bestOrder(group, out[i - 1], out[j + 1]).map((k) => group[k]);
      order[0].time = time;
      out.splice(i, order.length, ...order);
    }
    i = j + 1;
  }
  return out;
}

/** Google Maps directions through every stop, in order. */
export function directionsUrl(stops: Stop[]): string | undefined {
  if (stops.length < 2) return undefined;
  return `https://www.google.com/maps/dir/${stops.map((s) => `${s.lat.toFixed(5)},${s.lng.toFixed(5)}`).join('/')}`;
}
