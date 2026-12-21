# Phantom — travel timeline

A TripIt-style travel app for Android, plus a web version for iPhones and everyone else, built with Expo / React Native.

- **Finds confirmations in Gmail.** It reads flight, hotel, rental car, train, restaurant and event confirmations (read-only).
- **Groups them into trips** automatically, named after where you stay ("Lisbon & Porto").
- **Timeline tab.** Each day shows a prominent **Tonight** card (where you sleep, which night of the stay it is, confirmation #) and the day's plans in order. It flags overnight flights and nights with **no lodging booked**.
- **Syncs to Google Calendar.** It writes to a dedicated "Trips (Phantom)" calendar: hotels as all-day blocks, flights and trains with real times, cars as pick-up and return events. Re-syncing updates events in place.

- **Web version.** The same app at https://angela-ying.github.io/phantom/ (Add to Home Screen on an iPhone). Invite links open there on any phone. See [docs/firebase.md](docs/firebase.md#the-web-app-iphones-or-anyone-without-the-android-app).

| Timeline | Travel day | Trips |
|---|---|---|
| ![](docs/screenshots/timeline.png) | ![](docs/screenshots/timeline-move-day.png) | ![](docs/screenshots/trips.png) |

## How it works

```
Gmail ──► src/lib/google/gmail.ts      search + fetch confirmation emails
            │
            ▼
          src/lib/parsing/             schema.org JSON-LD first (what Gmail's own
            │                          trip cards use), keyword heuristics as fallback
            ▼
          src/lib/merge.ts             dedupe by confirmation #, newest email wins
            │
            ▼
          src/lib/inbox.ts             private suggestions until you add them to a trip
            │
            ▼
          src/lib/sync/trip-store.ts   shared trips in Firestore (offline-capable)
          src/lib/trips.ts             trip dates and names
          src/lib/timeline.ts          per-day "tonight" + ordered entries
            │
            ├──► src/app/              Timeline · Trips · Settings tabs
            └──► src/lib/google/calendar.ts   idempotent sync to "Trips (Phantom)"
```

- **Times are stored as local wall-clock times** at the venue ("check-in 15:00 in Lisbon"), with the UTC offset when the email gives one. Days never shift with your phone's time zone.
- **Stable IDs** (from the confirmation # or flight number + date) mean re-scans and changed bookings update existing items instead of duplicating them. Items you remove stay removed.
- **Gmail stays private.** Each phone scans its own owner's inbox. Bookings found there stay on the phone until that person adds them to a trip. Trips are shared through Firebase (Firestore) with the people who joined them; see [docs/firebase.md](docs/firebase.md). Signed out, everything stays on the device.
- **Least-privilege scopes:** `gmail.readonly` and `calendar.app.created`. The second lets the app touch only the calendar it created, never your other calendars.

## Run it

Google Sign-In uses native code, so you need a **development build**. Expo Go won't work.

```bash
npm install
npm test            # unit tests for parsing, trips, timeline, calendar sync
npm run typecheck
npx expo lint

# Android: needs Android Studio / an emulator or a USB-connected phone
npm run android     # = expo run:android (builds and installs the dev client)

# Or build in the cloud with EAS, no Android Studio needed
npx eas-cli@latest build --profile development --platform android
```

### Install on an Android phone without a computer

Every push to `main` or a `claude/**` branch runs **Actions → Android APK**. It builds the app and attaches `phantom.apk` to the GitHub Release named **android-latest**. Open that release on your phone, tap `phantom.apk`, and allow installs from your browser when Android asks. The build takes about 15–20 minutes.

This APK is signed with the React Native template's public debug key. Its SHA-1 is `5E:8F:16:06:2E:A3:CD:2C:4A:0D:54:78:76:BA:A6:F3:8C:AB:F6:25`, which is the value for the Android OAuth client below. Because the key is public, these builds are for personal testing only.

You can try the app without Google: tap **Try a demo trip** on the empty Timeline screen.

## Google Cloud setup (one-time)

1. Create a project at <https://console.cloud.google.com>.
2. **Enable APIs:** Gmail API and Google Calendar API.
3. **OAuth consent screen:** choose External and add the scopes `.../auth/gmail.readonly` and `.../auth/calendar.app.created`. Leave it in **Testing** and add your own Google account under *Test users*.
4. **Credentials → Create OAuth client ID:**
   - **Android**: package name `com.phantom.travel` plus the SHA-1 of your signing key. For local debug builds, run `cd android && ./gradlew signingReport` after the first `expo run:android`. For EAS builds, run `npx eas-cli credentials`.
   - **Web application**: no settings needed. Copy its client ID into `app.json → expo.extra.googleWebClientId`.
   - **iOS** (later): bundle ID `com.phantom.travel`. Put its client ID in `extra.googleIosClientId`, and its *reversed* client ID in the google-signin plugin's `iosUrlScheme` in `app.json`.
5. Rebuild the app after changing `app.json`.

> `gmail.readonly` is a Google **restricted** scope. It works for you and up to 100 test users while the app is in Testing. Publishing to the Play Store for the public requires Google's OAuth verification and a third-party security assessment (CASA). TripIt avoids this with an email-forwarding address. See the roadmap.

## Project layout

```
src/app/                 screens (Expo Router): index = Timeline, trips, settings
src/components/          DayCard (tonight banner + timeline rows), Screen, Button…
src/lib/types.ts         domain model
src/lib/parsing/         schema-org.ts, heuristic.ts
src/lib/google/          auth.ts, gmail.ts, calendar.ts, http.ts
src/lib/trips.ts         grouping + naming
src/lib/timeline.ts      day-by-day builder
src/lib/inbox.ts         Gmail suggestions → trips
src/lib/sync/            shared-trip store (Firestore), invite links
src/services/firebase.ts Firebase Auth + Firestore, emulator connection
src/state/               app store (persisted), shared trips, Google provider (scan/sync)
firebase/                Firestore rules, emulator tests, placeholder config files
```

## Roadmap

- **Better extraction:** send the text of emails that have no markup to an LLM (for example Claude) through a small backend, so API keys never ship in the app. Items found this way get the same "needs review" flag as heuristic ones.
- **Forwarding address** (`plans@…`): a backend inbox you forward confirmations to. This avoids the restricted Gmail scope and works with any email provider.
- Manual add/edit of reservations; PDF/attachment parsing.
- Background scan (`expo-background-task`) and flight status / gate change alerts.
- Map view per day; offline documents (boarding passes).
- Time zone lookup per city so timed events without an offset land correctly in Calendar.
- iOS build: the code is already cross-platform. The remaining work is the iOS OAuth client plus an EAS iOS build (needs an Apple Developer account).
