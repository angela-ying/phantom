import { assertFails, assertSucceeds, initializeTestEnvironment, type RulesTestEnvironment } from '@firebase/rules-unit-testing';
import { arrayRemove, arrayUnion, collection, deleteDoc, deleteField, doc, getDoc, getDocs, query, serverTimestamp, setDoc, setLogLevel, updateDoc, where } from 'firebase/firestore';
import { readFileSync } from 'fs';
import { resolve } from 'path';

setLogLevel('silent');
let env: RulesTestEnvironment;
const CODE = 'k3j9x2pq7m';

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-phantom',
    firestore: { rules: readFileSync(resolve(__dirname, '../firestore.rules'), 'utf8') },
  });
});
afterAll(() => env.cleanup());
beforeEach(() => env.clearFirestore());

const db = (uid: string) => env.authenticatedContext(uid).firestore();
const trip = (uid: string) => doc(db(uid), 'trips/vn');
const res = (uid: string, id = 'f1') => doc(db(uid), `trips/vn/reservations/${id}`);
const newTrip = (owner: string) => ({ name: 'Vietnam', owner, members: [owner], memberNames: { [owner]: 'Mei' }, joinCode: CODE, createdAt: serverTimestamp() });
const flight = (by: string) => ({ id: 'f1', kind: 'flight', title: 'VN99 SFO → HAN', start: { local: '2027-03-30T23:50' }, confidence: 'structured',
  departure: { code: 'SFO' }, arrival: { code: 'HAN' }, travelers: ['Mei Lin'], addedBy: by, addedAt: serverTimestamp() });

async function seed() {
  await assertSucceeds(setDoc(trip('mei'), newTrip('mei')));
}
const join = (uid: string, name: string, code = CODE) =>
  updateDoc(trip(uid), { members: arrayUnion(uid), [`memberNames.${uid}`]: name, joinedWith: code });

describe('trips', () => {
  it('lets you start a trip only as its sole member and owner', async () => {
    await assertFails(setDoc(trip('mei'), { ...newTrip('mei'), members: ['mei', 'sam'] }));
    await assertFails(setDoc(trip('mei'), newTrip('sam')));
    await assertFails(setDoc(trip('mei'), { ...newTrip('mei'), joinCode: 'short' }));
    await assertFails(setDoc(doc(env.unauthenticatedContext().firestore(), 'trips/vn'), newTrip('mei')));
    await assertSucceeds(setDoc(trip('mei'), newTrip('mei')));
  });

  it('hides a trip from people who have not joined', async () => {
    await seed();
    await assertSucceeds(getDoc(trip('mei')));
    await assertFails(getDoc(trip('sam')));
    await assertSucceeds(getDocs(query(collection(db('mei'), 'trips'), where('members', 'array-contains', 'mei'))));
    await assertFails(getDocs(collection(db('sam'), 'trips')));
  });

  it('lets someone join with the invite code, adding only themselves', async () => {
    await seed();
    await assertFails(join('sam', 'Sam', 'wrongcode1'));
    await assertFails(updateDoc(trip('sam'), { members: arrayUnion('sam', 'eve'), 'memberNames.sam': 'Sam', joinedWith: CODE }));
    await assertFails(updateDoc(trip('sam'), { members: arrayUnion('sam'), 'memberNames.sam': 'Sam', joinedWith: CODE, name: 'Mine now' }));
    await assertSucceeds(join('sam', 'Sam'));
    await assertSucceeds(getDoc(trip('sam')));
  });

  it('lets members rename the trip, and only the owner change the invite code', async () => {
    await seed();
    await join('sam', 'Sam');
    await assertSucceeds(updateDoc(trip('sam'), { name: 'Vietnam with Sam' }));
    await assertFails(updateDoc(trip('sam'), { 'memberNames.mei': 'Someone else' }));
    await assertFails(updateDoc(trip('sam'), { joinCode: 'newcode123' }));
    await assertSucceeds(updateDoc(trip('mei'), { joinCode: 'newcode123' }));
    await assertFails(join('eve', 'Eve'));
    await assertFails(updateDoc(trip('eve'), { name: 'Hijacked' }));
  });

  it('lets a member leave, but not the owner, and only the owner delete it', async () => {
    await seed();
    await join('sam', 'Sam');
    await assertFails(updateDoc(trip('mei'), { members: arrayRemove('mei'), 'memberNames.mei': deleteField() }));
    await assertFails(deleteDoc(trip('sam')));
    await assertSucceeds(updateDoc(trip('sam'), { members: arrayRemove('sam'), 'memberNames.sam': deleteField() }));
    await assertFails(getDoc(trip('sam')));
    await assertSucceeds(deleteDoc(trip('mei')));
  });
});

describe('reservations', () => {
  it('can be read and added only by members, as themselves', async () => {
    await seed();
    await assertFails(setDoc(res('sam'), flight('sam')));
    await join('sam', 'Sam');
    await assertFails(setDoc(res('sam'), flight('mei')));
    await assertFails(setDoc(res('sam'), { ...flight('sam'), id: 'other' }));
    await assertFails(setDoc(res('sam'), { ...flight('sam'), kind: 'spaceship' }));
    await assertSucceeds(setDoc(res('sam'), flight('sam')));
    await assertSucceeds(getDoc(res('mei')));
    await assertFails(getDoc(res('eve')));
  });

  it('can be edited, removed and restored by any member, and deleted only by whoever added it', async () => {
    await seed();
    await join('sam', 'Sam');
    await assertSucceeds(setDoc(res('mei'), flight('mei')));
    await assertSucceeds(updateDoc(res('sam'), { travelers: ['Mei Lin', 'Sam Park'] }));
    await assertSucceeds(updateDoc(res('sam'), { removedAt: serverTimestamp(), removedBy: 'sam' }));
    await assertSucceeds(updateDoc(res('mei'), { removedAt: deleteField(), removedBy: deleteField() }));
    await assertFails(updateDoc(res('sam'), { addedBy: 'sam' }));
    await assertFails(updateDoc(res('eve'), { title: 'x' }));
    await assertFails(deleteDoc(res('sam')));
    await assertSucceeds(deleteDoc(res('mei')));
  });
});
