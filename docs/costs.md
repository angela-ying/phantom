# Running costs

Goal: Phantom costs nothing to run for a family's trips.

| Piece | How it works | Cost |
| --- | --- | --- |
| Finding bookings | Gmail API, read-only, from the phone | Free |
| Calendar sync | Google Calendar API, from the phone | Free |
| Sign-in | Google sign-in; each person uses their own Google account | Free |
| Suggested plans | Plain code on the phone: works out free mornings, afternoons and evenings from flights, trains and bookings, then picks from built-in area ideas | Free, no network calls |
| Sight guides | Written ahead of time and bundled in the app (`src/lib/content/`, `src/lib/guides.ts`) | Free at runtime |
| Walking routes | Shortest order worked out on the phone; directions open in Google Maps | Free |
| Android app | Built by GitHub Actions and attached to the `android-latest` release | Free within GitHub’s monthly minutes |
| Server | None | Free |

## No AI calls at runtime

The app never calls Claude, so there is no API key to protect and no per-use bill.
Content is added ahead of time instead:

- Built-in cities: Lisbon, Sintra, Porto, Tokyo, Kamakura, Fujikawaguchiko,
  Auckland, Rotorua, Taupō, Wellington, Christchurch, Queenstown, Wānaka,
  Lake Tekapo, Hanoi, Huế, Hội An, Đà Nẵng and Hồ Chí Minh City.
- To add a city, ask Claude Code to write its areas and guides, then rebuild the app.
  This uses your Claude subscription, not paid API usage.
- A test fails if any built-in sight is missing a guide.

The browser prototype can still ask Claude for ideas and guides in cities without built-in
content. Those calls run on the viewer’s own Claude plan.

## Choices still to make

- **Maps.** The prototype draws a simple route diagram. For a real street map, use MapLibre
  with free OpenStreetMap-based tiles; that needs no API key and no billing account.
  Google’s Maps SDK would also work, but it needs a Cloud billing account.
- **Hotel coordinates.** Booking emails often omit coordinates. Use the phone’s built-in
  geocoder (`expo-location`), which is free, rather than a paid geocoding API.
- **iPhone.** An iOS build needs an Apple Developer account at $99 a year. A free
  alternative for iPhone users is to share the “Trips (Phantom)” Google Calendar, which
  shows every booking and plan on any phone.
- **Google “Testing” mode.** It allows up to 100 test users, which is plenty for family and
  friends. Google may expire sign-ins for apps in testing mode after about a week, so you may need
  to sign in again occasionally.

## Accounts and group trips

Everyone signs in with their own Google account and connects their own Gmail. Scanning
happens on each person’s phone, so no server ever reads anyone’s email. What it finds is a
private suggestion (“From your Gmail”) until that person adds it to a trip; nothing joins a
trip automatically (`src/lib/inbox.ts`).

Group trips are the only data that has to be shared between phones. They live in Firebase
(Firestore), on the free Spark plan: a family-and-friends group uses a tiny fraction of its
daily allowance. Firebase was chosen over Supabase for three reasons. It keeps working
offline, which matters abroad. Its free projects don’t pause when idle. And it shares the
Google sign-in the app already needs. Each person’s private suggestions stay on their own
phone. See [firebase.md](firebase.md).

Each friend must be added as a test user on the Google sign-in screen while the app is in
“Testing” mode (up to 100 people).
