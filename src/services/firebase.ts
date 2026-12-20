/**
 * Firebase for shared trips: Auth (signed in with the same Google account that reads
 * Gmail) and Firestore. Uses the native SDKs via React Native Firebase, so trips are
 * cached on the phone and work offline.
 *
 * Set EXPO_PUBLIC_FIREBASE_EMULATOR_HOST to point the app at a local emulator
 * (`npm run emulators`): "10.0.2.2" from the Android emulator, or your computer's
 * LAN address from a phone on the same Wi-Fi. Leave it unset to use the real project.
 */

import {
  connectAuthEmulator,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithCredential,
  signOut as fbSignOut,
  type User,
} from '@react-native-firebase/auth';
import * as firestore from '@react-native-firebase/firestore';
import { getRandomBytes } from 'expo-crypto';

import { createTripStore, type FirestoreFns, type Me } from '@/lib/sync/trip-store';

export const EMULATOR_HOST = process.env.EXPO_PUBLIC_FIREBASE_EMULATOR_HOST ?? '';

let connected = false;
function services() {
  const auth = getAuth();
  const db = firestore.getFirestore();
  if (EMULATOR_HOST && !connected) {
    connectAuthEmulator(auth, `http://${EMULATOR_HOST}:9099`);
    firestore.connectFirestoreEmulator(db, EMULATOR_HOST, 8080);
  }
  connected = true;
  return { auth, db };
}

export type FirebaseUser = User;

export function onUserChanged(cb: (user: FirebaseUser | null) => void): () => void {
  return onAuthStateChanged(services().auth, cb);
}

/** Sign in to Firebase with the ID token from Google Sign-In. */
export async function signInWithGoogle(idToken: string): Promise<void> {
  await signInWithCredential(services().auth, GoogleAuthProvider.credential(idToken));
}

/**
 * Emulator only: sign in as a made-up person, without Google. The Auth emulator
 * accepts an unsigned token, so you can try group trips with two phones or emulators.
 */
export async function signInForTesting(name: string): Promise<void> {
  if (!EMULATOR_HOST) throw new Error('Test sign-in only works with the Firebase emulator.');
  const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '.') || 'tester';
  const fakeToken = JSON.stringify({ sub: `test-${slug}`, email: `${slug}@example.com`, email_verified: true, name: name.trim() });
  await signInWithCredential(services().auth, GoogleAuthProvider.credential(fakeToken));
}

export async function signOutOfFirebase(): Promise<void> {
  await fbSignOut(services().auth);
}

export function tripStoreFor(me: Me) {
  return createTripStore(firestore as unknown as FirestoreFns, services().db, me, getRandomBytes);
}
