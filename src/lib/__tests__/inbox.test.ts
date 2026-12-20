import { acceptReservation, inboxItems, suggestTrip } from '@/lib/inbox';
import type { Reservation, Trip } from '@/lib/types';

const trip = (id: string, startDate: string, endDate: string): Trip => ({ id, name: id, startDate, endDate, reservationIds: [`${id}_r`] });
const hotel = (id: string, from: string, to: string): Reservation => ({
  id, kind: 'lodging', title: id, confidence: 'structured', place: { name: id }, start: { local: `${from}T15:00` }, end: { local: `${to}T11:00` },
});
const flight = (id: string, at: string, travelers?: string[]): Reservation => ({
  id, kind: 'flight', title: id, confidence: 'structured', departure: { code: 'DAD' }, arrival: { code: 'LAX' }, start: { local: at }, travelers,
});

const vietnam = trip('vn', '2027-03-30', '2027-04-09');
const tokyo = trip('tyo', '2027-02-18', '2027-02-25');

describe('Gmail inbox', () => {
  it('matches a booking to the trip whose dates it falls in, with a day of slack', () => {
    expect(suggestTrip(hotel('cooking', '2027-04-05', '2027-04-05'), [tokyo, vietnam])?.id).toBe('vn');
    expect(suggestTrip(flight('early', '2027-03-29T22:00'), [tokyo, vietnam])?.id).toBe('vn');
    expect(suggestTrip(hotel('work', '2027-05-10', '2027-05-12'), [tokyo, vietnam])).toBeUndefined();
  });

  it('lists only bookings nobody has added or dismissed, soonest first', () => {
    const imported = [hotel('work', '2027-05-10', '2027-05-12'), hotel('vn_r', '2027-03-31', '2027-04-03'), hotel('cooking', '2027-04-05', '2027-04-05'), hotel('spam', '2027-04-06', '2027-04-07')];
    const items = inboxItems(imported, [tokyo, vietnam], new Set(['spam']));
    expect(items.map((i) => [i.reservation.id, i.trip?.id])).toEqual([['cooking', 'vn'], ['work', undefined]]);
  });

  it('puts the person adding a flight on it when the email named nobody', () => {
    expect(acceptReservation(flight('f', '2027-04-07T09:40'), 'Sam Park').travelers).toEqual(['Sam Park']);
    expect(acceptReservation(flight('f', '2027-04-07T09:40', ['Mei Lin']), 'Sam Park').travelers).toEqual(['Mei Lin']);
    expect(acceptReservation(hotel('h', '2027-04-01', '2027-04-03'), 'Sam Park').travelers).toBeUndefined();
  });
});
