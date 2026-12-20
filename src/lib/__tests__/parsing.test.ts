import { parseHumanDate, parseIsoLocal } from '@/lib/dates';
import { parseEmail } from '@/lib/parsing';
import { parseHeuristic } from '@/lib/parsing/heuristic';
import { parseSchemaOrg } from '@/lib/parsing/schema-org';
import type { FlightReservation, LodgingReservation } from '@/lib/types';

import {
  cancelledHotelHtml,
  flightEmailHtml,
  hotelEmailHtml,
  hotelPlainText,
  newsletter,
  restaurantPlainText,
} from './fixtures/emails';

describe('dates', () => {
  it('keeps venue wall-clock time from ISO strings', () => {
    expect(parseIsoLocal('2027-03-14T20:15:00-07:00')).toEqual({ local: '2027-03-14T20:15', offset: '-07:00' });
    expect(parseIsoLocal('2027-03-14')).toEqual({ local: '2027-03-14', offset: undefined });
    expect(parseIsoLocal('2027-03-14T08:00:00Z')).toEqual({ local: '2027-03-14T08:00', offset: '+00:00' });
  });

  it('parses human dates in common formats', () => {
    expect(parseHumanDate('Tuesday, March 16, 2027 at 7:30 PM')).toBe('2027-03-16T19:30');
    expect(parseHumanDate('Thursday, 18 March 2027 from 3:00 PM')).toBe('2027-03-18T15:00');
    expect(parseHumanDate('Sat, Mar 20, 2027')).toBe('2027-03-20');
    expect(parseHumanDate('12:00 AM on Mar 1, 2027')).toBe('2027-03-01T00:00');
    expect(parseHumanDate('no date here')).toBeUndefined();
  });
});

describe('schema.org parsing', () => {
  it('extracts multi-segment flights', () => {
    const res = parseSchemaOrg(flightEmailHtml) as FlightReservation[];
    expect(res).toHaveLength(2);
    expect(res[0]).toMatchObject({
      kind: 'flight',
      flightNumber: 'UA110',
      title: 'UA110 SFO → JFK',
      confirmation: 'RXJ34P',
      seat: '14C',
      start: { local: '2027-03-14T20:15', offset: '-07:00' },
      end: { local: '2027-03-15T04:30', offset: '-04:00' },
      confidence: 'structured',
    });
    // Flight number already prefixed with the IATA code isn't doubled.
    expect(res[1].flightNumber).toBe('UA1');
    expect(res[0].id).not.toBe(res[1].id);
  });

  it('extracts lodging with address and city', () => {
    const [hotel] = parseSchemaOrg(hotelEmailHtml) as LodgingReservation[];
    expect(hotel).toMatchObject({
      kind: 'lodging',
      title: 'Ace Hotel New York',
      confirmation: 'abc456',
      start: { local: '2027-03-15T15:00' },
      end: { local: '2027-03-18T11:00' },
      place: { city: 'New York', address: '20 W 29th St, New York, NY, 10001, US' },
    });
  });

  it('ignores cancelled reservations', () => {
    expect(parseSchemaOrg(cancelledHotelHtml)).toEqual([]);
  });

  it('gives the same id when a booking is re-sent with new dates', () => {
    const [a] = parseSchemaOrg(hotelEmailHtml);
    const [b] = parseSchemaOrg(hotelEmailHtml.replace('2027-03-18T11:00', '2027-03-19T11:00'));
    expect(a.id).toBe(b.id);
  });
});

describe('heuristic parsing', () => {
  it('finds a restaurant reservation', () => {
    const [r] = parseHeuristic(restaurantPlainText);
    expect(r).toMatchObject({
      kind: 'restaurant',
      title: 'Lilia',
      start: { local: '2027-03-16T19:30' },
      confirmation: '98321',
      confidence: 'heuristic',
    });
  });

  it('finds a hotel stay from check-in/check-out lines', () => {
    const [r] = parseHeuristic(hotelPlainText);
    expect(r).toMatchObject({
      kind: 'lodging',
      title: 'The Greenwich Hotel',
      start: { local: '2027-03-18T15:00' },
      end: { local: '2027-03-20T12:00' },
      confirmation: 'GH77812',
    });
  });

  it('ignores marketing emails', () => {
    expect(parseHeuristic(newsletter)).toEqual([]);
  });

  it('prefers structured markup over heuristics', () => {
    const res = parseEmail({ subject: 'Your booking confirmation', from: 'x', html: hotelEmailHtml });
    expect(res).toHaveLength(1);
    expect(res[0].confidence).toBe('structured');
  });
});
