import { cityKey } from '@/lib/areas';
import { suggestPlans } from '@/lib/suggest';
import { buildTimeline } from '@/lib/timeline';
import { groupIntoTrips } from '@/lib/trips';
import type { Reservation } from '@/lib/types';

const m = (r: Partial<Reservation> & Pick<Reservation, 'id' | 'kind' | 'title' | 'start'>) => ({ confidence: 'structured', ...r }) as Reservation;
const hotel = (id: string, title: string, city: string, from: string, to: string) =>
  m({ id, kind: 'lodging', title, place: { name: title, city }, start: { local: `${from}T15:00` }, end: { local: `${to}T11:00` } } as never);
const flight = (id: string, from: string, to: string, dep: string, arr: string) =>
  m({ id, kind: 'flight', title: `${from} → ${to}`, departure: { code: from }, arrival: { code: to }, start: { local: dep }, end: { local: arr } } as never);

function plan(items: Reservation[]) {
  const [trip] = groupIntoTrips(items);
  const days = buildTimeline(trip, items);
  return suggestPlans(days, items).map((s) => `${days[s.dayIndex].date} ${s.part} ${s.city}: ${s.area.name}`);
}

describe('New Zealand', () => {
  const trip = [
    flight('f1', 'SFO', 'AKL', '2027-02-01T21:30', '2027-02-03T07:00'),
    hotel('h1', 'Hotel in Auckland', 'Auckland', '2027-02-03', '2027-02-05'),
    hotel('h2', 'Lakeside Rotorua', 'Rotorua', '2027-02-05', '2027-02-07'),
    flight('f2', 'ROT', 'ZQN', '2027-02-07T12:00', '2027-02-07T14:30'),
    hotel('h3', 'Queenstown lodge', 'Queenstown', '2027-02-07', '2027-02-10'),
    m({ id: 't1', kind: 'activity', title: 'Milford Sound coach & cruise', start: { local: '2027-02-08T07:00' }, end: { local: '2027-02-08T20:00' } } as never),
    flight('f3', 'ZQN', 'AKL', '2027-02-10T15:00', '2027-02-10T16:50'),
  ];
  const out = plan(trip);

  it('plans every city around the flights and the booked Milford tour', () => {
    expect(out).toMatchSnapshot();
    expect(out.some((x) => x.includes('Milford'))).toBe(false);
    expect(out.some((x) => x.startsWith('2027-02-08'))).toBe(false); // the tour fills the day
    expect(out.filter((x) => x.includes('Rotorua')).length).toBeGreaterThan(1);
  });
});

describe('Vietnam', () => {
  const trip = [
    flight('f1', 'SFO', 'HAN', '2027-03-01T23:50', '2027-03-03T05:30'),
    hotel('h1', 'Old Quarter hotel', 'Hà Nội', '2027-03-03', '2027-03-06'),
    m({ id: 'c1', kind: 'activity', title: 'Halong Bay day cruise', start: { local: '2027-03-05T08:00' }, end: { local: '2027-03-05T19:30' } } as never),
    flight('f2', 'HAN', 'DAD', '2027-03-06T10:00', '2027-03-06T11:20'),
    hotel('h2', 'Riverside villa', 'Hội An', '2027-03-06', '2027-03-09'),
    flight('f3', 'DAD', 'SGN', '2027-03-09T13:00', '2027-03-09T14:25'),
    hotel('h3', 'Saigon hotel', 'Thành phố Hồ Chí Minh', '2027-03-09', '2027-03-11'),
    flight('f4', 'SGN', 'SFO', '2027-03-11T23:30', '2027-03-11T21:00'),
  ];
  const out = plan(trip);

  it('matches accented and local city names', () => {
    expect(cityKey('Hà Nội')).toBe(cityKey('Hanoi'));
    expect(cityKey('Thành phố Hồ Chí Minh')).toBe(cityKey('Ho Chi Minh City'));
    expect(cityKey('Saigon')).toBe(cityKey('Ho Chi Minh City'));
    expect(cityKey('Hội An')).toBe(cityKey('Hoi An'));
  });

  it('plans each city and skips the booked Hạ Long cruise', () => {
    expect(out).toMatchSnapshot();
    expect(out.some((x) => x.includes('Hạ Long'))).toBe(false);
    for (const city of ['Hanoi', 'Hoi An', 'Ho Chi Minh City']) expect(out.some((x) => x.includes(city))).toBe(true);
  });
});
