import { demoReservations } from '@/lib/demo';
import { mergeReservations } from '@/lib/merge';
import { buildTimeline } from '@/lib/timeline';
import { currentOrNextTrip, groupIntoTrips } from '@/lib/trips';
import type { Reservation } from '@/lib/types';

const TODAY = '2027-03-01';
const demo = demoReservations(TODAY); // trip runs Mar 15 – Mar 21

describe('groupIntoTrips', () => {
  it('groups a multi-city trip into one, named after where you stay', () => {
    const trips = groupIntoTrips(demo);
    expect(trips).toHaveLength(1);
    expect(trips[0]).toMatchObject({ name: 'Lisbon & Porto', startDate: '2027-03-15', endDate: '2027-03-21' });
    expect(trips[0].reservationIds).toHaveLength(demo.length);
  });

  it('splits reservations separated by more than a day', () => {
    const later: Reservation = {
      id: 'x',
      kind: 'restaurant',
      title: 'Dinner',
      start: { local: '2027-05-01T19:00' },
      confidence: 'manual',
    };
    const trips = groupIntoTrips([...demo, later]);
    expect(trips.map((t) => t.name)).toEqual(['Lisbon & Porto', 'Dinner']);
  });

  it('applies user renames', () => {
    const [t] = groupIntoTrips(demo);
    expect(groupIntoTrips(demo, { [t.id]: 'Portugal!' })[0].name).toBe('Portugal!');
  });

  it('picks the ongoing trip, then the next one', () => {
    const trips = groupIntoTrips(demo);
    expect(currentOrNextTrip(trips, '2027-03-17')?.id).toBe(trips[0].id);
    expect(currentOrNextTrip(trips, TODAY)?.id).toBe(trips[0].id);
  });
});

describe('buildTimeline', () => {
  const [trip] = groupIntoTrips(demo);
  const days = buildTimeline(trip, demo);

  it('has one entry per day of the trip', () => {
    expect(days.map((d) => d.date)).toEqual([
      '2027-03-15', '2027-03-16', '2027-03-17', '2027-03-18', '2027-03-19', '2027-03-20', '2027-03-21',
    ]);
  });

  it('shows where you sleep each night', () => {
    expect(days.map((d) => d.stay?.title ?? null)).toEqual([
      null, // red-eye
      'Memmo Alfama',
      'Memmo Alfama',
      'Memmo Alfama',
      'The Lodge Hotel', // check-out Lisbon, check-in Porto same day
      'The Lodge Hotel',
      null, // fly home — the trip's last night isn't a gap
    ]);
    expect(days[0].overnightTransit?.id).toBe('demo_flight_out');
    expect(days.some((d) => d.missingStay)).toBe(false);
  });

  it('orders the day chronologically with clear labels', () => {
    const move = days[4]; // Lisbon -> Porto
    expect(move.entries.map((e) => `${e.time ?? '--'} ${e.label}: ${e.title}`)).toEqual([
      '11:00 Check out: Memmo Alfama',
      '12:39 Depart: AP 133 Lisboa Oriente → Porto Campanhã',
      '16:00 Check in: The Lodge Hotel',
    ]);
    expect(days[2].entries.map((e) => e.label)).toEqual(['Activity', 'Dinner']);
  });

  it('describes overnight flights on both days', () => {
    expect(days[0].entries[0]).toMatchObject({ label: 'Depart', time: '21:40' });
    expect(days[0].entries[0].subtitle).toContain('arrives 9:35 AM next day');
    expect(days[1].entries[0]).toMatchObject({ label: 'Arrive', time: '09:35', subtitle: 'in Lisbon (LIS)' });
  });

  it('flags nights with no lodging booked', () => {
    const withoutPorto = demo.filter((r) => r.id !== 'demo_hotel_porto');
    const [t] = groupIntoTrips(withoutPorto);
    const d = buildTimeline(t, withoutPorto);
    expect(d.filter((x) => x.missingStay).map((x) => x.date)).toEqual(['2027-03-19', '2027-03-20']);
  });
});

describe('mergeReservations', () => {
  const base: Reservation = {
    id: 'a',
    kind: 'restaurant',
    title: 'Old',
    start: { local: '2027-03-01T19:00' },
    confidence: 'structured',
    source: { messageId: '1', receivedAt: '2027-01-01T00:00:00Z' },
  };

  it('newer emails update existing reservations', () => {
    const newer = { ...base, title: 'New', source: { messageId: '2', receivedAt: '2027-02-01T00:00:00Z' } };
    expect(mergeReservations({ a: base }, [newer]).next.a.title).toBe('New');
    expect(mergeReservations({ a: newer }, [base]).next.a.title).toBe('New');
  });

  it('does not let heuristics overwrite structured data, or anything overwrite manual edits', () => {
    const guess = { ...base, title: 'Guess', confidence: 'heuristic' as const, source: { messageId: '3', receivedAt: '2027-05-01T00:00:00Z' } };
    expect(mergeReservations({ a: base }, [guess]).next.a.title).toBe('Old');
    const manual = { ...base, confidence: 'manual' as const };
    expect(mergeReservations({ a: manual }, [{ ...base, title: 'X', source: { messageId: '9', receivedAt: '2030-01-01' } }]).next.a.title).toBe('Old');
  });

  it('keeps dismissed reservations out', () => {
    expect(mergeReservations({}, [base], new Set(['a'])).added).toBe(0);
  });
});
