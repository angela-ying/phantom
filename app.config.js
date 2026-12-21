/**
 * app.json holds the configuration. This file fills in what can be derived from the
 * Firebase config files, so the real-project setup is just "drop in the two files":
 *
 * - extra.googleWebClientId comes from google-services.json (the web OAuth client
 *   Firebase creates when Google sign-in is turned on). Google Sign-In needs it to
 *   return the ID token that signs the person in to Firebase.
 * - On iOS, once GoogleService-Info.plist has a REVERSED_CLIENT_ID, Google Sign-In
 *   reads its URL scheme and client ID from that file instead of app.json.
 *
 * - extra.firebaseWeb, the project settings the web app needs, comes from
 *   firebase/web-config.json (the snippet Firebase shows for a web app) or, failing
 *   that, from google-services.json.
 * - EXPO_BASE_URL (e.g. "/phantom") serves the web app from a sub-path, as GitHub
 *   Pages does.
 *
 * Builds that talk to the local Firebase emulator (EXPO_PUBLIC_FIREBASE_EMULATOR_HOST
 * set at build time) also allow plain HTTP, which the emulator speaks and Android
 * otherwise blocks in release builds.
 */
const fs = require('fs');
const path = require('path');

function readFile(rel) {
  try {
    return fs.readFileSync(path.join(__dirname, rel), 'utf8');
  } catch {
    return null;
  }
}

/** The web client ID (client_type 3) from google-services.json, if Firebase made one. */
function webClientIdFrom(json) {
  if (!json) return '';
  try {
    for (const client of JSON.parse(json).client ?? []) {
      const web = (client.oauth_client ?? []).find((c) => c.client_type === 3);
      if (web) return web.client_id;
    }
  } catch {}
  return '';
}

/** The web app's Firebase settings: web-config.json if present, else from the Android file. */
function firebaseWebFrom(webJson, androidJson) {
  try {
    if (webJson) return JSON.parse(webJson);
  } catch {}
  try {
    const g = JSON.parse(androidJson);
    const id = g.project_info.project_id;
    return { apiKey: g.client[0].api_key[0].current_key, authDomain: `${id}.firebaseapp.com`, projectId: id };
  } catch {
    return null;
  }
}

module.exports = ({ config }) => {
  const android = readFile(config.android?.googleServicesFile ?? '');
  const plist = readFile(config.ios?.googleServicesFile ?? '') ?? '';
  const emulator = !!process.env.EXPO_PUBLIC_FIREBASE_EMULATOR_HOST;
  const iosFromPlist = plist.includes('<key>REVERSED_CLIENT_ID</key>');

  const baseUrl = process.env.EXPO_BASE_URL;

  return {
    ...config,
    experiments: { ...config.experiments, ...(baseUrl ? { baseUrl } : {}) },
    extra: {
      firebaseWeb: firebaseWebFrom(readFile('firebase/web-config.json'), android),
      ...config.extra,
      googleWebClientId: config.extra?.googleWebClientId || webClientIdFrom(android),
    },
    plugins: config.plugins.map((p) => {
      const [name, options] = Array.isArray(p) ? p : [p, undefined];
      if (name === '@react-native-google-signin/google-signin' && iosFromPlist) {
        return name;
      }
      if (name === 'expo-build-properties' && emulator) {
        return [name, { ...options, android: { ...(options?.android ?? {}), usesCleartextTraffic: true } }];
      }
      return p;
    }),
  };
};
