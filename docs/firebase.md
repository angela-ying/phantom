# Shared trips (Firebase)

Everyone signs in with their own Google account. Phantom reads each person’s Gmail on
their own phone; what it finds is a private suggestion until they add it to a trip.
Trips live in Firestore and are shared by the people who joined them. Firestore keeps a
copy on each phone, so trips open and can be edited offline, and sync when back online.

## How it fits together

| Piece | Where |
| --- | --- |
| Data rules (who can see and change what) | `firebase/firestore.rules` |
| Trip store: create, invite and join, add, remove and restore, live updates | `src/lib/sync/trip-store.ts` |
| Gmail suggestions and matching them to trips | `src/lib/inbox.ts` |
| Firebase in the app (sign-in, emulator connection) | `src/services/firebase.ts`, `src/state/shared.tsx` |
| Invite links (`phantom://join?trip=…&code=…`) | `src/app/+native-intent.tsx`, Trips tab |

Firestore layout:

- `trips/{tripId}`: `name`, `owner`, `members` (user ids), `memberNames`, `joinCode`.
- `trips/{tripId}/reservations/{id}`: a booking, plus `addedBy` and `addedAt`. When
  someone removes it, it gets `removedAt` and `removedBy`, and can be restored.

What the rules allow:

- Only members can see a trip and its bookings.
- You can start a trip only with yourself as its owner and only member.
- Anyone with the invite code can join, adding only themselves.
- Members can rename the trip, add bookings (as themselves), and edit, remove or restore
  any booking.
- Only the person who added a booking can delete it outright; others remove it instead.
- Members can leave the trip, except the owner.
- Only the owner can delete the trip or issue a new invite code. A new code stops old
  links working.

## Working against the emulator

The emulator needs Java 25 or newer.

```bash
npm run emulators       # Firestore on :8080, Auth on :9099, project "demo-phantom"
npm run test:emulator   # rules and trip-store tests; starts and stops the emulator itself
```

CI runs `npm run test:emulator` on every push.

To point the app at the emulator, set `EXPO_PUBLIC_FIREBASE_EMULATOR_HOST` when building
or starting it:

- **Android emulator:** use `10.0.2.2`.
- **Phone on the same Wi-Fi:** use your computer’s local network address, for example
  `192.168.1.20`.
- **APK built by GitHub Actions:** set the repository variable `FIREBASE_EMULATOR_HOST`.

With the emulator, Settings shows **Sign in for testing**. Type any name to sign in as
that person without Google. To try a group trip, use two phones or emulators. Start a
trip on one, tap **Invite** on the Trips tab, and open the link on the other.

`firebase/google-services.json` and `firebase/GoogleService-Info.plist` are placeholders
for the emulator’s demo project. They contain no secrets.

## Moving to a real Firebase project (with the Google setup)

The phone-friendly checklist is at https://claude.ai/artifact/LwQfwktGBebbRAoVv9aFKp
(private to the repo owner). In short:

1. Add Firebase to the existing Google Cloud project in the Firebase console.
2. Turn on **Authentication → Google**. Do this before downloading the config files, so
   they include the OAuth client IDs.
3. Create a **Firestore** database (Standard, production mode, a region near the group;
   the free Spark plan is enough).
4. Publish `firebase/firestore.rules` in the console's Rules tab, or
   `npx -y firebase-tools@16.0.1 deploy --only firestore:rules --project <id>`.
5. Register the Android app (`com.phantom.travel`, SHA-1 from the CI workflow) and a
   web app. Replace the placeholder `firebase/google-services.json` with the download,
   and put the web app's `firebaseConfig` values in `firebase/web-config.json`. (The iOS
   app and `GoogleService-Info.plist` only matter for a native iPhone build, later.) They are client
   config, not secrets; access is enforced by the rules.
6. Add `angela-ying.github.io` under Authentication → Settings → Authorized domains,
   so Google sign-in works on the web app.
7. Add everyone who will connect Gmail as a test user under Google Auth Platform →
   Audience while the app is in Testing.

Nothing else to edit: `app.config.js` reads the web client ID from google-services.json
(Google Sign-In needs it to return the ID token Firebase uses), and on iOS the Google
Sign-In URL scheme comes from the plist's `REVERSED_CLIENT_ID`. Builds without
`EXPO_PUBLIC_FIREBASE_EMULATOR_HOST` talk to the real project.

## The web app (iPhones, or anyone without the Android app)

The same app, built for the browser with `npm run web:build`. On the web,
`services/firebase.web.ts` uses the Firebase JS SDK (trips cached in IndexedDB) and
`lib/google/auth.web.ts` signs in with a Google popup through Firebase Auth.

- Joining from an invite link only asks for name and email. Connecting Gmail is a
  separate, optional step, and its access token lasts about an hour (browsers get no
  refresh token), after which reading Gmail asks to sign in again.
- Invite links are https links to the web app, so they open on any phone.
- The `Web app` workflow publishes `dist/` to the `gh-pages` branch, served by GitHub
  Pages at https://angela-ying.github.io/phantom/ once Pages is turned on for that
  branch. `scripts/web-pwa.js` adds the Home Screen manifest and icon and a 404.html
  fallback so deep links load the app.
- On an iPhone: open the link in Safari → Share → Add to Home Screen.
