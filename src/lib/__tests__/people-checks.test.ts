import { tripChecks } from '@/lib/checks';
import { mergeReservations } from '@/lib/merge';
import { toReservation } from '@/lib/parsing/schema-org';
import { isFor, peopleLabel, personName, tripPeople } from '@/lib/people';
import { buildTimeline } from '@/lib/timeline';
import { groupIntoTrips } from '@/lib/trips';
import type { Reservation } from '@/lib/types';

const flight = (id: string, from: string, to: string, dep: string, arr: string, travelers?: string[]): Reservation => ({
  id, kind: 'flight', title: `${from} → ${to}`, confidence: 'structured', travelers,
  departure: { code: from }, arrival: { code: to }, start: { local: dep }, end: { local: arr },
});
const hotel = (id: string, city: string, from: string, to: string): Reservation => ({
  id, kind: 'lodging', title: `${city} hotel`, confidence: 'structured',
  place: { name: `${city} hotel`, city }, start: { local: `${from}T15:00` }, end: { local: `${to}T11:00` },
});
const checksFor = (items: Reservation[]) => {
  const [trip] = groupIntoTrips(items);
  return tripChecks(buildTimeline(trip, items), items);
};

describe('travellers', () => {
  it('normalises airline passenger names', () => {
    expect(personName('LIN/MEI MRS')).toBe('Mei Lin');
    expect(personName('DAVID LIN')).toBe('David Lin');
    expect(personName('Sam Park-Lee')).toBe('Sam Park-Lee');
  });

  it('reads passengers from schema.org and keeps everyone when one email arrives per passenger', () => {
    const node = (name: string, at: string) => ({
      '@type': 'FlightReservation', reservationNumber: 'VNQ8TZ', underName: { '@type': 'Person', name },
      reservationFor: { '@type': 'Flight', flightNumber: '99', airline: { name: 'Vietnam Airlines', iataCode: 'VN' },
        departureAirport: { iataCode: 'SFO' }, arrivalAirport: { iataCode: 'HAN' }, departureTime: '2027-03-30T23:50:00-07:00' },
    });
    const a = toReservation(node('LIN/MEI MRS', ''))!;
    const b = toReservation(node('LIN/DAVID MR', ''))!;
    expect(a.id).toBe(b.id);
    expect(a.travelers).toEqual(['Mei Lin']);
    const { next } = mergeReservations({}, [a]);
    const merged = mergeReservations(next, [{ ...b, source: { messageId: '1', receivedAt: '2027-01-01' } }]).next[a.id];
    expect(merged.travelers).toEqual(['Mei Lin', 'David Lin']);
  });

  it('treats bookings with no names as everyone’s', () => {
    const items = [flight('f1', 'SFO', 'HAN', '2027-03-30T23:50', '2027-04-01T05:30', ['Mei Lin', 'David Lin']), hotel('h1', 'Hanoi', '2027-04-01', '2027-04-04')];
    expect(tripPeople(items)).toEqual(['Mei Lin', 'David Lin']);
    expect(isFor(items[1], 'Sam Park')).toBe(true);
    expect(isFor(items[0], 'Sam Park')).toBe(false);
    expect(peopleLabel(['Mei Lin', 'David Lin'])).toBe('Mei & David');
    expect(peopleLabel(['Mei Lin', 'David Lin'], ['Mei Lin', 'David Lin'])).toBe('Everyone');
  });
});

describe('trip checks', () => {
  it('passes a complete trip', () => {
    expect(checksFor([
      flight('f1', 'JFK', 'LIS', '2027-01-03T21:40', '2027-01-04T09:35'),
      hotel('h1', 'Lisbon', '2027-01-04', '2027-01-07'),
      flight('f2', 'LIS', 'JFK', '2027-01-07T12:00', '2027-01-07T15:00'),
    ])).toEqual([]);
  });

  it('flags a night with nowhere to stay and a move with nothing booked', () => {
    const checks = checksFor([
      flight('f1', 'JFK', 'NRT', '2027-02-18T11:00', '2027-02-19T15:00'),
      hotel('h1', 'Tokyo', '2027-02-19', '2027-02-22'),
      hotel('h2', 'Fujikawaguchiko', '2027-02-23', '2027-02-25'),
      flight('f2', 'HND', 'JFK', '2027-02-25T18:00', '2027-02-25T17:00'),
    ]);
    expect(checks).toEqual([
      expect.objectContaining({ kind: 'no-stay', dates: ['2027-02-22'], city: 'Tokyo' }),
      expect.objectContaining({ kind: 'no-transfer', date: '2027-02-23', from: 'Tokyo', to: 'Fujikawaguchiko' }),
    ]);
  });

  it('flags a traveller with no flight', () => {
    const checks = checksFor([
      flight('f1', 'SFO', 'HAN', '2027-03-30T23:50', '2027-04-01T05:30', ['Mei Lin']),
      { ...hotel('h1', 'Hanoi', '2027-04-01', '2027-04-04'), travelers: ['Mei Lin', 'Sam Park'] },
      flight('f2', 'HAN', 'SFO', '2027-04-04T12:00', '2027-04-04T09:00', ['Mei Lin']),
    ]);
    expect(checks).toEqual([{ kind: 'no-flight', dayIndex: 0, person: 'Sam Park' }]);
  });
});
