import { demoReservations } from '@/lib/demo';
import { bestOrder, dayStops, directionsUrl, distanceKm, routeKm } from '@/lib/geo';
import { toEvents } from '@/lib/google/calendar';
import { guideFor } from '@/lib/guides';
import { sightsLabel } from '@/lib/sights';
import { buildTimeline } from '@/lib/timeline';
import { groupIntoTrips } from '@/lib/trips';
import type { SightsPlan } from '@/lib/types';
import { tourFor, walkingUrl } from '@/lib/walk';

const demo = demoReservations('2027-03-01'); // trip runs Mar 15 – Mar 21
const [trip] = groupIntoTrips(demo);
const days = buildTimeline(trip, demo);
const plan = (id: string) => demo.find((r) => r.id === id) as SightsPlan;

describe('sights plans', () => {
  it('labels fixed and flexible plans', () => {
    expect(sightsLabel(plan('demo_sights_alfama'))).toBe('Evening · ~2 h');
    expect(sightsLabel(plan('demo_sights_belem'))).toBe('Full day');
    expect(sightsLabel(plan('demo_sights_porto'))).toBe('Morning · ~3 h');
    expect(sightsLabel(plan('demo_sights_sunset'))).toBe('Sightseeing · ~2 h');
  });

  it('places flexible plans by part of day among timed items', () => {
    expect(days[1].entries.map((e) => e.label)).toEqual(['Arrive', 'Check in', 'Evening · ~2 h']);
    expect(days[1].entries[2]).toMatchObject({ part: 'evening', time: undefined });
    // Full-day plans lead the day.
    expect(days[3].entries[0]).toMatchObject({ label: 'Full day', part: 'full-day', title: 'Belém' });
    // Morning (09:00) sorts before a 10:00 car pick-up; fixed 18:30 sightseeing is timed.
    expect(days[5].entries.map((e) => `${e.time ?? '--'} ${e.label}`)).toEqual([
      '-- Morning · ~3 h',
      '10:00 Pick up car',
      '15:30 Activity',
      '18:30 Sightseeing · ~2 h',
    ]);
  });

  it('syncs to the calendar', () => {
    expect(toEvents(plan('demo_sights_belem'), 'UTC')[0]).toMatchObject({ start: { date: '2027-03-18' }, end: { date: '2027-03-19' } });
    const [morning] = toEvents(plan('demo_sights_porto'), 'Europe/Lisbon');
    expect(morning.start).toEqual({ dateTime: '2027-03-20T09:00:00', timeZone: 'Europe/Lisbon' });
    expect(morning.end).toEqual({ dateTime: '2027-03-20T12:00:00', timeZone: 'Europe/Lisbon' });
    expect(morning.description).toContain('• Livraria Lello');
  });
});

describe('map stops', () => {
  it('starts where you woke up, follows the day, and ends at tonight’s stay', () => {
    const stops = dayStops(days, 3, demo); // Belém day
    // Sights are reordered into a route: out to the far end first, then working back toward the hotel.
    expect(stops.map((s) => s.name)).toEqual([
      'Memmo Alfama',
      'Belém Tower',
      'Jerónimos Monastery',
      'Pastéis de Belém',
      'LX Factory',
      'Memmo Alfama',
    ]);
    expect(stops[0].isStay && stops[stops.length - 1].isStay).toBe(true);
    expect(routeKm(stops)).toBeGreaterThan(10);
  });

  it('collapses the morning hotel into check-out and handles moving cities', () => {
    const stops = dayStops(days, 4, demo); // Lisbon -> Porto
    expect(stops.map((s) => s.name)).toEqual(['Memmo Alfama', 'Lisboa Oriente', 'Porto Campanhã', 'The Lodge Hotel']);
    expect(stops[0].time).toBe('11:00');
  });

  it('measures distance and builds a directions link', () => {
    expect(distanceKm({ lat: 38.7223, lng: -9.1393 }, { lat: 41.1579, lng: -8.6291 })).toBeCloseTo(274, -1);
    expect(directionsUrl(dayStops(days, 3, demo))).toMatch(/^https:\/\/www\.google\.com\/maps\/dir\/38\.71140,-9\.13060\//);
  });
});

describe('walking tours', () => {
  it('orders points into the shortest path', () => {
    const line = [0.004, 0.001, 0.003, 0.002].map((lng) => ({ lat: 0, lng }));
    const free = bestOrder(line).map((i) => line[i].lng);
    expect([free, [...free].reverse()]).toContainEqual([0.001, 0.002, 0.003, 0.004]);
    // Starting from the east end, it walks west.
    expect(bestOrder(line, { lat: 0, lng: 0.01 }).map((i) => line[i].lng)).toEqual([0.004, 0.003, 0.002, 0.001]);
  });

  it('builds a tour with walks, a ride to get there, and guides', () => {
    const tour = tourFor(days, 3, demo, 'demo_sights_belem')!;
    expect(tour.stops.map((s) => s.sight.name)).toEqual(['Belém Tower', 'Jerónimos Monastery', 'Pastéis de Belém', 'LX Factory']);
    expect(tour.from?.name).toBe('Memmo Alfama');
    expect(tour.stops[0].legIn?.walk).toBe(false); // ~7 km from Alfama: take transit
    expect(tour.stops[1].legIn?.walk).toBe(true);
    expect(tour.stops[1].legIn!.minutes).toBeGreaterThan(10);
    expect(tour.stops.every((s) => s.guide?.story.length)).toBe(true);
    expect(tour.budgetMinutes).toBe(9 * 60);
    expect(tour.visitMinutes).toBe(45 + 75 + 30 + 60);
  });

  it('starts an Alfama walk from the hotel next door', () => {
    const tour = tourFor(days, 1, demo, 'demo_sights_alfama')!;
    expect(tour.stops[0].sight.name).toBe('Miradouro de Santa Luzia');
    expect(tour.stops[0].legIn).toMatchObject({ walk: true });
    expect(tour.stops[0].legIn!.minutes).toBeLessThan(5);
  });

  it('matches guides by name regardless of accents and aliases', () => {
    expect(guideFor({ name: 'jeronimos monastery' })?.blurb).toMatch(/Manuel I/);
    expect(guideFor({ name: 'Torre de Belém' })?.blurb).toMatch(/Tagus/);
    expect(guideFor({ name: 'Somewhere new' })).toBeUndefined();
  });

  it('links to walking directions', () => {
    const url = walkingUrl([{ lat: 1, lng: 2 }, { lat: 3, lng: 4 }, { lat: 5, lng: 6 }])!;
    expect(url).toContain('travelmode=walking');
    expect(url).toContain('origin=1.00000,2.00000');
    expect(url).toContain('destination=5.00000,6.00000');
    expect(url).toContain('waypoints=3.00000%2C4.00000');
  });
});

describe('anytime areas', () => {
  it('labels and syncs plans with no time slot as all-day', () => {
    const area: SightsPlan = { ...plan('demo_sights_porto'), part: 'anytime', durationHours: undefined };
    expect(sightsLabel(area)).toBe('Anytime');
    expect(sightsLabel({ ...area, durationHours: 3 })).toBe('Anytime · ~3 h');
    expect(toEvents(area, 'UTC')[0].start).toEqual({ date: '2027-03-20' });
  });
});
