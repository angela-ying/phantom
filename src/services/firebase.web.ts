/**
 * Web version of services/firebase.ts, for the browser app (Phantom on the web, e.g. on
 * an iPhone). Same exports, built on the Firebase JS SDK instead of React Native
 * Firebase. Trips are cached in the browser (IndexedDB) so they open without signal.
 *
 * The project settings come from app config (extra.firebaseWeb), which app.config.js
 * fills in from firebase/web-config.json or, failing that, google-services.json.
 */

import Constants from 'expo-constants';
import { getRandomBytes } from 'expo-crypto';
import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  connectAuthEmulator,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithCredential,
  signOut as fbSignOut,
  type Auth,
  type User,
} from 'firebase/auth';
import * as firestore from 'firebase/firestore';

import { createTripStore, type FirestoreFns, type Me } from '@/lib/sync/trip-store';

export const EMULATOR_HOST = process.env.EXPO_PUBLIC_FIREBASE_EMULATOR_HOST ?? '';

interface WebConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  appId?: string;
}

let cached: { auth: Auth; db: firestore.Firestore } | null = null;

export function services() {
  if (cached) return cached;
  const config = (Constants.expoConfig?.extra as { firebaseWeb?: WebConfig } | undefined)?.firebaseWeb;
  if (!config?.apiKey) throw new Error('Firebase isn’t set up for the web yet.');
  const app = getApps().length ? getApp() : initializeApp(config);
  const auth = getAuth(app);
  let db: firestore.Firestore;
  try {
    db = firestore.initializeFirestore(app, {
      localCache: firestore.persistentLocalCache({ tabManager: firestore.persistentMultipleTabManager() }),
    });
  } catch {
    // Already initialised (fast refresh), or the browser has no IndexedDB.
    db = firestore.getFirestore(app);
  }
  if (EMULATOR_HOST) {
    connectAuthEmulator(auth, `http://${EMULATOR_HOST}:9099`, { disableWarnings: true });
    firestore.connectFirestoreEmulator(db, EMULATOR_HOST, 8080);
  }
  cached = { auth, db };
  return cached;
}

export type FirebaseUser = User;

export function onUserChanged(cb: (user: FirebaseUser | null) => void): () => void {
  try {
    return onAuthStateChanged(services().auth, cb);
  } catch {
    cb(null);
    return () => {};
  }
}

/** On the web, Google sign-in (lib/google/auth.web.ts) already signs in to Firebase. */
export async function signInWithGoogle(idToken: string): Promise<void> {
  await signInWithCredential(services().auth, GoogleAuthProvider.credential(idToken));
}

/** Emulator only: sign in as a made-up person, without Google. */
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
