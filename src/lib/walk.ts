/**
 * A walking tour through one sights plan: the suggested order, how long the walks between
 * sights take, and the guide for each sight.
 */

import { dayStops, distanceKm, type Stop } from '@/lib/geo';
import { guideFor } from '@/lib/guides';
import { sightsHours } from '@/lib/sights';
import type { Reservation, Sight, SightGuide, SightsPlan, TimelineDay } from '@/lib/types';

/** Streets are rarely straight: real walking distance is about 1.3× the straight line. */
const DETOUR = 1.3;
const WALK_KMH = 4.5;
/** Beyond this (straight-line) distance, suggest transit or a taxi instead of walking. */
export const MAX_WALK_KM = 2.5;
/** Time at a sight when its guide doesn't say. */
const DEFAULT_VISIT_MIN = 30;

export interface Leg {
  /** Estimated distance along streets. */
  km: number;
  minutes: number;
  walk: boolean;
}

export interface TourStop {
  sight: Sight;
  lat: number;
  lng: number;
  guide?: SightGuide;
  visitMinutes: number;
  /** How you get here from the previous stop (or from `from`, for the first). */
  legIn?: Leg;
}

export interface Tour {
  plan: SightsPlan;
  stops: TourStop[];
  /** Sights with no location, listed after the route. */
  unplaced: Sight[];
  /** Where you are before the tour (usually the hotel) and where you head after. */
  from?: Stop;
  to?: Stop;
  legOut?: Leg;
  /** Walking between sights only (getting there is separate). */
  walkKm: number;
  walkMinutes: number;
  visitMinutes: number;
  /** The time the plan was given, in minutes. */
  budgetMinutes: number;
}

export function leg(a: { lat: number; lng: number }, b: { lat: number; lng: number }): Leg {
  const straight = distanceKm(a, b);
  const km = straight * DETOUR;
  const walk = straight <= MAX_WALK_KM;
  // Transit time is a rough guess: a 10-minute wait plus ~20 km/h through the city.
  const minutes = walk ? Math.max(1, Math.round((km / WALK_KMH) * 60)) : Math.round(10 + (km / 20) * 60);
  return { km, minutes, walk };
}

/** The walking tour for a sights plan on a given day of the trip. */
export function tourFor(days: TimelineDay[], index: number, reservations: Reservation[], planId: string): Tour | undefined {
  const plan = reservations.find((r) => r.id === planId);
  if (plan?.kind !== 'sights') return undefined;
  const stops = dayStops(days, index, reservations);
  const first = stops.findIndex((s) => s.reservationId === planId);
  let last = first;
  while (first >= 0 && last + 1 < stops.length && stops[last + 1].reservationId === planId) last++;
  const ordered = first >= 0 ? stops.slice(first, last + 1) : [];
  const byKey = new Map(plan.sights.map((s) => [`${plan.id}:${s.id}`, s]));

  const tourStops: TourStop[] = [];
  let prev: { lat: number; lng: number } | undefined = first > 0 ? stops[first - 1] : undefined;
  for (const st of ordered) {
    const sight = byKey.get(st.key);
    if (!sight) continue;
    const guide = guideFor(sight);
    tourStops.push({ sight, lat: st.lat, lng: st.lng, guide, visitMinutes: guide?.visitMinutes ?? DEFAULT_VISIT_MIN, legIn: prev ? leg(prev, st) : undefined });
    prev = st;
  }
  const placed = new Set(tourStops.map((t) => t.sight.id));
  const between = tourStops.slice(1).map((t) => t.legIn!);
  const to = first >= 0 ? stops[last + 1] : undefined;
  return {
    plan,
    stops: tourStops,
    unplaced: plan.sights.filter((s) => !placed.has(s.id)),
    from: first > 0 ? stops[first - 1] : undefined,
    to,
    legOut: to && prev ? leg(prev, to) : undefined,
    walkKm: between.reduce((a, l) => a + l.km, 0),
    walkMinutes: between.reduce((a, l) => a + l.minutes, 0),
    visitMinutes: tourStops.reduce((a, t) => a + t.visitMinutes, 0),
    budgetMinutes: Math.round(sightsHours(plan) * 60),
  };
}

/** Google Maps walking directions through the stops, in order (Maps allows up to 9 waypoints). */
export function walkingUrl(points: { lat: number; lng: number }[]): string | undefined {
  if (points.length < 2) return undefined;
  const ll = (p: { lat: number; lng: number }) => `${p.lat.toFixed(5)},${p.lng.toFixed(5)}`;
  const mid = points.slice(1, -1).slice(0, 9).map(ll).join('|');
  return (
    `https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=${ll(points[0])}` +
    `&destination=${ll(points[points.length - 1])}${mid ? `&waypoints=${encodeURIComponent(mid)}` : ''}`
  );
}
