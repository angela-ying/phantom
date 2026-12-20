import { demoReservations } from '@/lib/demo';
import { guideFor } from '@/lib/guides';
import { AREAS } from '@/lib/areas';
import { planFromSuggestion, suggestPlans } from '@/lib/suggest';
import { buildTimeline } from '@/lib/timeline';
import { groupIntoTrips } from '@/lib/trips';

const demo = demoReservations('2027-03-01'); // trip runs Mar 15 – Mar 21
const [trip] = groupIntoTrips(demo);
const days = buildTimeline(trip, demo);

describe('suggested plans', () => {
  const out = suggestPlans(days, demo);
  const show = () => out.map((s) => `${s.dayIndex} ${s.part} ${s.area.id} | ${s.reason}`);

  it('fills free slots around bookings', () => {
    expect(show()).toMatchSnapshot();
  });

  it('never suggests on the day you leave home', () => {
    expect(out.some((s) => s.dayIndex === 0)).toBe(false);
  });

  it('uses the morning before a train, in the city you are leaving', () => {
    const before = out.find((s) => s.dayIndex === 4 && s.part === 'morning');
    expect(before?.city).toBe('Lisbon');
    expect(before?.reason).toMatch(/until the 12:39 PM train to Porto/);
    const after = out.find((s) => s.dayIndex === 4 && s.part === 'evening');
    expect(after?.city).toBe('Porto');
  });

  it('skips ideas already booked or planned', () => {
    expect(out.some((s) => s.area.id === 'lis-sintra')).toBe(false); // Sintra tour is booked
    expect(out.some((s) => s.area.id === 'opo-gaia')).toBe(false); // port cellar tasting is booked
    const planned = new Set(demo.flatMap((r) => (r.kind === 'sights' ? r.sights.map((x) => x.name) : [])));
    expect(out.flatMap((s) => s.sights).some((x) => planned.has(x.name))).toBe(false);
  });

  it('offers the next idea when one is dismissed', () => {
    const first = out[0];
    const again = suggestPlans(days, demo, { dismissed: [first.key] });
    const same = again.find((s) => s.dayIndex === first.dayIndex && s.part === first.part);
    expect(same?.area.id).not.toBe(first.area.id);
  });

  it('turns a suggestion into a plan', () => {
    const plan = planFromSuggestion(out[0]);
    expect(plan).toMatchObject({ kind: 'sights', title: out[0].area.name, part: out[0].part, start: { local: out[0].date } });
    expect(plan.sights.every((s) => s.place?.lat)).toBe(true);
  });

  it('has a built-in guide for every sight in every idea', () => {
    const missing = AREAS.flatMap((a) => a.sights).filter((s) => !guideFor(s)).map((s) => s.name);
    expect(missing).toEqual([]);
  });
});
