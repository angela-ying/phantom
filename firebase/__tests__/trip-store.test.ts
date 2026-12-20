import { initializeTestEnvironment, type RulesTestEnvironment } from '@firebase/rules-unit-testing';
import { randomBytes } from 'crypto';
import * as fs from 'firebase/firestore';
import { readFileSync } from 'fs';
import { resolve } from 'path';

import { createTripStore, inviteLink, parseInvite, toTrip, type SharedTrip } from '@/lib/sync/trip-store';
import type { Reservation } from '@/lib/types';

fs.setLogLevel('silent');
let env: RulesTestEnvironment;
beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-phantom',
    firestore: { rules: readFileSync(resolve(__dirname, '../firestore.rules'), 'utf8') },
  });
});
afterAll(() => env.cleanup());
beforeEach(() => env.clearFirestore());

const bytes = (n: number) => new Uint8Array(randomBytes(n));
const storeFor = (uid: string, name: string) => createTripStore(fs, env.authenticatedContext(uid).firestore(), { uid, name }, bytes);

/** Follows a person's trips; `until` waits for a state matching the check. */
function watch(store: ReturnType<typeof storeFor>) {
  let latest: SharedTrip[] = [];
  let waiters: { check: (t: SharedTrip[]) => boolean; done: () => void }[] = [];
  const stop = store.watchTrips((t) => {
    latest = t;
    waiters = waiters.filter((w) => (w.check(t) ? (w.done(), false) : true));
  }, (e) => { throw e; });
  return {
    stop,
    get trips() { return latest; },
    until: (check: (t: SharedTrip[]) => boolean) =>
      check(latest) ? Promise.resolve(latest) : new Promise<SharedTrip[]>((done) => waiters.push({ check, done: () => done(latest) })),
  };
}

const flight = (id: string, at: string, travelers: string[]): Reservation => ({
  id, kind: 'flight', title: id, confidence: 'structured', travelers, departure: { code: 'SFO' }, arrival: { code: 'HAN' },
  start: { local: at }, end: { local: at }, seat: undefined,
});
const hotel: Reservation = { id: 'h1', kind: 'lodging', title: 'Old Quarter hotel', confidence: 'structured',
  place: { name: 'Old Quarter hotel', city: 'Hà Nội' }, start: { local: '2027-04-01T14:00' }, end: { local: '2027-04-04T12:00' } };

describe('shared trips on the emulator', () => {
  it('runs a group trip from start to finish', async () => {
    const mei = storeFor('mei', 'Mei'), sam = storeFor('sam', 'Sam');
    const meiView = watch(mei), samView = watch(sam);

    // Mei starts the trip with her flight and the hotel.
    const created = mei.createTrip('Vietnam', [flight('vn99', '2027-03-30T23:50', ['Mei Lin', 'David Lin']), hotel]);
    const id = created.id;
    await created.synced;
    let [t] = await meiView.until((ts) => ts[0]?.reservations.length === 2);
    expect(t).toMatchObject({ id, name: 'Vietnam', owner: 'mei', members: [{ uid: 'mei', name: 'Mei' }] });
    expect(t.reservations.map((r) => [r.reservation.id, r.addedBy])).toEqual([['vn99', 'mei'], ['h1', 'mei']]);
    expect(toTrip(t)).toMatchObject({ startDate: '2027-03-30', endDate: '2027-04-04' });
    expect(samView.trips).toEqual([]);

    // Sam can't get in with a wrong code, then joins with Mei's invite link.
    await expect(sam.joinTrip(id, 'wrongcode1')).rejects.toThrow();
    const invite = parseInvite(inviteLink(t))!;
    expect(invite.tripId).toBe(id);
    await sam.joinTrip(invite.tripId, invite.code);
    [t] = await samView.until((ts) => ts[0]?.reservations.length === 2);
    await meiView.until((ts) => ts[0]?.members.length === 2);

    // Sam adds his own flight; Mei sees it live.
    await sam.addReservations(id, [flight('vn105', '2027-03-31T22:30', ['Sam Park'])]);
    [t] = await meiView.until((ts) => ts[0]?.reservations.some((r) => r.reservation.id === 'vn105'));
    expect(t.reservations.find((r) => r.reservation.id === 'vn105')?.addedBy).toBe('sam');

    // Mei corrects who's on a flight, then removes it; Sam can restore it.
    await mei.updateReservation(id, 'vn99', { travelers: ['Mei Lin'] });
    await samView.until((ts) => ts[0]?.reservations.find((r) => r.reservation.id === 'vn99')?.reservation.travelers?.length === 1);
    await mei.removeReservation(id, 'vn105');
    [t] = await samView.until((ts) => ts[0]?.removed.length === 1);
    expect(t.reservations.map((r) => r.reservation.id)).toEqual(['vn99', 'h1']);
    await sam.restoreReservation(id, 'vn105');
    await meiView.until((ts) => ts[0]?.reservations.length === 3 && ts[0]?.removed.length === 0);

    // Renaming shows up for everyone; Sam leaves and loses access; Mei deletes the trip.
    await sam.renameTrip(id, 'Vietnam 2027');
    await meiView.until((ts) => ts[0]?.name === 'Vietnam 2027');
    await sam.leaveTrip(id);
    await samView.until((ts) => ts.length === 0);
    await meiView.until((ts) => ts[0]?.members.length === 1);
    await mei.deleteTrip(id);
    await meiView.until((ts) => ts.length === 0);

    meiView.stop();
    samView.stop();
  });

  it('stops old invite links working when the owner makes a new code', async () => {
    const mei = storeFor('mei', 'Mei'), sam = storeFor('sam', 'Sam');
    const meiView = watch(mei);
    const { id, synced } = mei.createTrip('Tokyo');
    await synced;
    const [before] = await meiView.until((ts) => ts.length === 1 && !!ts[0].joinCode);
    expect(toTrip(before)).toBeNull();
    await mei.newInviteCode(id);
    await meiView.until((ts) => ts[0]?.joinCode !== before.joinCode);
    await expect(sam.joinTrip(id, before.joinCode)).rejects.toThrow();
    meiView.stop();
  });
});
