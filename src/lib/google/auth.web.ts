/**
 * Web version of lib/google/auth.ts. Google sign-in runs through Firebase Auth in a
 * popup, which signs in to Firebase (shared trips) and returns a Google access token
 * for Gmail and Calendar in one step.
 *
 * Browsers get no refresh token, so the access token lasts about an hour. It's kept
 * for this tab only; after it expires, reading Gmail asks the person to sign in again.
 */

import { GoogleAuthProvider, signInWithPopup, signOut as fbSignOut, type User } from 'firebase/auth';

import { services } from '@/services/firebase.web';

export const SCOPES = [
  'https://www.googleapis.com/auth/gmail.readonly',
  'https://www.googleapis.com/auth/calendar.app.created',
];

export interface GoogleAccount {
  email: string;
  name: string | null;
  photo: string | null;
  /** Not needed on the web: the popup has already signed in to Firebase. */
  idToken: string | null;
}

const TOKEN_KEY = 'phantom.google.token';

function toAccount(u: User): GoogleAccount {
  return { email: u.email ?? '', name: u.displayName, photo: u.photoURL, idToken: null };
}

function saveToken(token: string) {
  try {
    sessionStorage.setItem(TOKEN_KEY, JSON.stringify({ token, expires: Date.now() + 55 * 60 * 1000 }));
  } catch {}
}

function savedToken(): string | null {
  try {
    const saved = JSON.parse(sessionStorage.getItem(TOKEN_KEY) ?? 'null') as { token: string; expires: number } | null;
    return saved && saved.expires > Date.now() ? saved.token : null;
  } catch {
    return null;
  }
}

/**
 * Gmail counts as connected only while this tab holds a live access token. Shared
 * trips don't depend on it: the Firebase sign-in lasts until the person signs out.
 */
export async function restoreSession(): Promise<GoogleAccount | null> {
  try {
    const auth = services().auth;
    await auth.authStateReady();
    return auth.currentUser && savedToken() ? toAccount(auth.currentUser) : null;
  } catch {
    return null;
  }
}

/** Sign in for shared trips only (name and email), without asking for Gmail. */
export async function signInBasic(): Promise<void> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  try {
    await signInWithPopup(services().auth, provider);
  } catch (e) {
    const code = (e as { code?: string }).code;
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return;
    if (code === 'auth/popup-blocked') throw new Error('Allow pop-ups for this site, then try again.');
    throw e;
  }
}

export async function signIn(): Promise<GoogleAccount | null> {
  const provider = new GoogleAuthProvider();
  SCOPES.forEach((s) => provider.addScope(s));
  provider.setCustomParameters({ prompt: 'select_account' });
  try {
    const res = await signInWithPopup(services().auth, provider);
    const token = GoogleAuthProvider.credentialFromResult(res)?.accessToken;
    if (token) saveToken(token);
    return toAccount(res.user);
  } catch (e) {
    const code = (e as { code?: string }).code;
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return null;
    if (code === 'auth/popup-blocked') throw new Error('Allow pop-ups for this site, then try again.');
    throw e;
  }
}

export async function signOut(): Promise<void> {
  try {
    sessionStorage.removeItem(TOKEN_KEY);
  } catch {}
  await fbSignOut(services().auth);
}

export async function getAccessToken(): Promise<string> {
  const token = savedToken();
  if (token) return token;
  throw new Error('Sign in with Google again to read Gmail (on the web, access lasts an hour).');
}
