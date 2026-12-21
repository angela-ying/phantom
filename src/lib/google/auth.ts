/**
 * Google sign-in via the native SDK (Credential Manager on Android, GoogleSignIn
 * on iOS). Requires a development build — it does not run in Expo Go.
 */

import Constants from 'expo-constants';
import {
  GoogleSignin,
  isErrorWithCode,
  isSuccessResponse,
  statusCodes,
  type User,
} from '@react-native-google-signin/google-signin';

export const SCOPES = [
  // Read confirmation emails. Never modifies or sends mail.
  'https://www.googleapis.com/auth/gmail.readonly',
  // Create and manage only the calendar this app creates.
  'https://www.googleapis.com/auth/calendar.app.created',
];

const extra = (Constants.expoConfig?.extra ?? {}) as {
  googleWebClientId?: string;
  googleIosClientId?: string;
};

let configured = false;
function configure() {
  if (configured) return;
  GoogleSignin.configure({
    scopes: SCOPES,
    webClientId: extra.googleWebClientId || undefined,
    iosClientId: extra.googleIosClientId || undefined,
  });
  configured = true;
}

export interface GoogleAccount {
  email: string;
  name: string | null;
  photo: string | null;
  /** Signs this person in to Firebase for shared trips. Needs the web client ID set. */
  idToken: string | null;
}

function toAccount(u: User): GoogleAccount {
  return { email: u.user.email, name: u.user.name, photo: u.user.photo, idToken: u.idToken };
}

export async function restoreSession(): Promise<GoogleAccount | null> {
  configure();
  try {
    const res = await GoogleSignin.signInSilently();
    return res.type === 'success' ? toAccount(res.data) : null;
  } catch {
    return null;
  }
}

export async function signIn(): Promise<GoogleAccount | null> {
  configure();
  try {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    const res = await GoogleSignin.signIn();
    if (!isSuccessResponse(res)) return null;
    const missing = SCOPES.filter((s) => !res.data.scopes.includes(s));
    if (missing.length) {
      const granted = await GoogleSignin.addScopes({ scopes: missing });
      if (!granted || !isSuccessResponse(granted)) {
        throw new Error('Gmail and Calendar access are needed to import trips.');
      }
      return toAccount(granted.data);
    }
    return toAccount(res.data);
  } catch (e) {
    if (isErrorWithCode(e) && e.code === statusCodes.IN_PROGRESS) return null;
    throw e;
  }
}

/** On phones, signing in to share trips is the same as connecting Google. */
export async function signInBasic(): Promise<void> {
  await signIn();
}

export async function signOut(): Promise<void> {
  configure();
  await GoogleSignin.signOut();
}

/** Fresh access token for REST calls (the SDK refreshes it as needed). */
export async function getAccessToken(): Promise<string> {
  configure();
  const { accessToken } = await GoogleSignin.getTokens();
  return accessToken;
}
