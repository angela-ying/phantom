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

1. Add Firebase to the existing Google Cloud project in the Firebase console.
2. Turn on **Authentication → Google** as a sign-in method.
3. Create a **Firestore** database. Choose a region near you; the free (Spark) plan is
   enough.
4. Register the Android app (`com.phantom.travel`, with the SHA-1 from the CI workflow).
   Download its `google-services.json` over the placeholder. Do the same for iOS later.
5. Put the **web client ID** from the same project in `app.json` →
   `extra.googleWebClientId`. Google Sign-In needs it to return the ID token Firebase
   uses.
6. Deploy the rules: `npx -y firebase-tools@16.0.1 deploy --only firestore:rules --project <id>`.
7. Build without `EXPO_PUBLIC_FIREBASE_EMULATOR_HOST`.
