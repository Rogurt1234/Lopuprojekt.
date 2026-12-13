# Hommik frontend

React 18 + Vite + TypeScript, Tailwind CSS, TanStack Query, React Router, Recharts (electricity), MapLibre GL JS (globe) and TradingView lightweight-charts (stocks, Apache-2.0). This folder holds only UI code; it talks to the backend through the API described in [CONTRACT.md](../CONTRACT.md).

## Setup

Node.js 20.19+ is required.

```sh
cd frontend
npm ci
```

The dev server runs on **http://localhost:5173** (fixed port: the backend accepts credentialed requests from this origin only). Every request to `/api` is proxied to the backend, so cookies and CSRF checks behave as on a single site.

## Run against the mock backend

Mock mode serves realistic fixtures through the real routes, validation, auth and database, with no API keys.

```sh
# terminal 1
cd backend
npm run dev:mock

# terminal 2
cd frontend
npm run dev
```

## Run against the real backend

Set up the backend as described in [backend/README.md](../backend/README.md), then:

```sh
# terminal 1
cd backend
npm run dev

# terminal 2
cd frontend
npm run dev
```

Both backend modes listen on `http://localhost:3001`, so the frontend needs no change when you switch. The UI never ships fixture data; everything on screen comes from the API. If the backend runs somewhere else, copy `.env.example` to `.env` and set `VITE_API_PROXY_TARGET`:

```sh
VITE_API_PROXY_TARGET=http://localhost:4000
```

`VITE_API_URL` (empty by default) makes the browser call an absolute API base instead of the same-origin proxy, for example `http://localhost:3001/api/v1`. The backend only accepts credentialed writes from its configured `VITE_ORIGIN`, so keep the page on that origin.

Use `localhost` for both halves, not `127.0.0.1` for one of them; otherwise the browser treats them as different sites and drops the session cookie.

## Scripts

| Command             | What it does                                           |
| ------------------- | ------------------------------------------------------ |
| `npm run dev`       | Dev server with hot reload and the `/api` proxy        |
| `npm run build`     | Type-checks, then builds to `dist/`                    |
| `npm run preview`   | Serves the production build, still proxying `/api`    |
| `npm run typecheck` | TypeScript only                                        |
| `npm run lint`      | ESLint (no `any`, no `console`, no unused code)        |
| `npm run check:i18n` | et, en and ru have the same keys, and no UI text is hard-coded in `src/` |

In production, serve `dist/` and the API from the same host so that `/api/v1` resolves to the backend.

## Where things are

| Path              | Contents                                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------------------- |
| `src/api/`        | `types.ts` mirrors the contract one-to-one; `endpoints.ts` has one function per endpoint; `queries.ts` has the hooks and refetch intervals |
| `src/auth/`       | Session state (`/auth/me`) and the login guard                                                                      |
| `src/prefs/`      | Preferences: `/me/preferences` when logged in, `/dashboard` defaults plus `localStorage` when logged out            |
| `src/i18n/`       | `et.ts`, `en.ts` and `ru.ts` (every UI string; en and ru are lazy-loaded), date and number formatting in `Europe/Tallinn` |
| `src/panels/`     | Dashboard panels: news, weather, electricity, markets, currency, map, signals, Baltic, transport, digest            |
| `src/display/`    | The wall display: scenes, stage, Wi-Fi setup, pairing, the agent client                                             |
| `src/household/`  | `/kodu`: shared lists, notes, reminders, parcels, members and calendar connections                                  |
| `src/automation/` | `/automaatika`: Home Assistant and Shelly connections, loads, final-price rules and savings                        |
| `src/stream/`     | One shared `EventSource` on `/stream`: symbol subscriptions, resume via `lastEventId`, cache updates               |
| `src/world/`      | Globe (MapLibre, Natural Earth outlines bundled), event list, briefing player and narration, the VÄRSKE bar        |
| `src/markets/`    | Stock chart, compare, heatmap (squarified treemap), movers ticker, what-if, search                                  |
| `src/news/`       | Story items with outlet versions, "Näita vähem" filters                                                             |
| `src/pages/`      | `/`, `/hommik`, `/uudised`, `/maailm`, `/kaart`, `/laanemeri`, `/riik/:iso2`, `/turud`, `/turud/:symbol`, `/signaalid`, `/elekter`, `/automaatika`, `/liikumine`, `/kodu`, `/teavitused`, `/salvestatud`, `/seaded`, `/seaded/seadmed`, `/seo`, `/ekraan`, `/alusta`, `/login`, `/registreeru`; plus `/households/invite` and `/connect/calendar/callback` for e-mail and OAuth links |

## Behaviour worth knowing

- **Refresh timing:** electricity refetches a minute after each full hour, and tomorrow's prices every 10 minutes after 14:00 until they are published. Markets refresh every 5 minutes while the tab is visible, news every 10 minutes, weather every 15.
- **Electricity price:** the UI shows the final price (`finalCentsKwh`: energy, network fee by time band, taxes and VAT) labelled "Lõpphind", with a toggle to the bare exchange price; the choice is kept in this browser. Units are s/kWh in Estonian and c/kWh in English and Russian. The package line under the price links to `/seaded#energy`.
- **Price colours** are relative to the day: the cheapest third of slots is green, the most expensive third red.
- **News filters:** the dashboard has Eesti/Maailm tabs and at most six categories; choosing sources (several at once, grouped by region) lives on `/uudised` and is kept in the URL (`?allikad=`). The last dashboard list is kept in this browser so the first paint is never empty.
- **News feed** (`/uudised`) defaults to `sort=top`. The list never reorders by itself: a separate "head" query (every 10 minutes, and shortly after any `event.*` stream frame) counts unseen stories into a floating pill; pressing it reloads the list. The contract has no news stream frame, so event frames are used as the nudge.
- **Näita vähem:** signed in, filters are `/me/news-filters`; signed out they live in this browser. Both are also applied client-side so the item collapses immediately.
- **Globe:** the globe and its briefing are lazy chunks (MapLibre is ~340 kB gzipped, the largest chunk; Vite's size warning for it is expected). The pulse animation is capped at 60 fps and stops when the tab is hidden, the globe is off-screen, or reduced motion is on; with reduced motion the camera cuts instead of flying.
- **Narration** uses the Web Speech API and never starts without a click on "Kuula". If the browser has no Estonian voice, the English briefing of the same event is read while captions stay Estonian, and the UI says so.
- **Live prices:** ticks from `/stream` (at most 20 symbols per connection) flash the number for 150 ms; the LIVE badge appears only for `live: true` ticks.
- **Sign-in check:** the browser remembers that it signed in (`hommik.session`), so guests never call `/auth/me` and never log a 401. A browser that was signed in before this change needs to sign in once more.
- **Logged-out settings** (panel order, city, sources, topics, watchlist, language) are stored in this browser only. The theme choice is always stored locally.

## Onboarding (`/alusta`, contract v6)

- **When it appears:** only when the backend says so, via `redirectTo: "/alusta"` after registration, or `shouldPrompt` on a guest's first visit to `/`. Login always goes to the dashboard or the page the user came from. A finished or skipped flow redirects `/alusta` to `/seaded`. An abandoned flow is mentioned only as one line at the top of `/seaded`.
- **Steps:** the steps live in `src/onboarding/steps/` and are the same components that `/seaded` shows. Every change is saved through `PUT /onboarding/steps/:section` about 400 ms later, and "Edasi" saves immediately. The current step is kept in the URL (`?samm=`) and in this browser, so a reload resumes the right step.
- **Preview:** `POST /onboarding/preview` runs 300 ms after a change and shows real cached data. Sections without preview data say so instead of showing placeholders.
- **Guests:** the contract has no endpoint that returns a guest's saved document. The copy returned by each step save is therefore kept in `localStorage` (`hommik.onboarding.draft`). Before the first save it is built from `/dashboard` plus the defaults listed in CONTRACT.md v6.
- **Panels:** all ten panels are offered, each with a real sample line from the backend.
- **Password strength** uses the same zxcvbn-ts packages, dictionaries and common-password list as the backend. They are lazy-loaded on `/registreeru` only.

## Motion (`src/motion/`)

Motion only explains change: new data, a new scene, time passing, a touch. While something is being read, nothing moves except the wall display's thin scene-progress line.

- **Tokens:** `src/motion/tokens.ts` is the single source (durations 100/180/280/500/800 ms, `standard` and `exit` curves, at most 12 px of movement). `main.tsx` writes them onto `<html>` as `--m-*`, `--ease-*` and `--d-*`; Tailwind's `duration-*` and `ease-*` utilities map to them. Only `transform` and `opacity` animate, plus `stroke-dashoffset` for line drawing.
- **Signature pieces:** `SplitFlap` (clock, current price, departure times), `RollingNumber` (prices, temperatures, rates, with ▲/▼), bars that grow from the baseline and lines that draw (on a scene entry or a day switch, never on page load), a "now" marker that moves once a minute, the VÄRSKE bar, map markers that scale in, and one ring for a breaking event (at most three times).
- **Reduced motion:** the system setting, or "Vähem liikumist" in settings, turns movement into an instant swap or a 100 ms fade. The map jumps instead of flying. A kiosk can force it with `/ekraan?motion=reduce`.
- **Review page:** `/dev/motion` exists in development builds only. It shows every animation with replay buttons and a reduced-motion switch.

## Wall display (`/ekraan`, contract v7)

- **Device id:** on the Raspberry Pi, the agent serves the page and answers `/local/status` with the device id, then proxies `/api/v1` with the device credential. Elsewhere, a signed-in owner sees their first paired display (`?device=<id>` picks another).
- **Scenes:** every scene type in the v10 feed is drawn (news, a news overview, weather, electricity, markets, world events, day and calendar, Baltic, signals, transport, digest, household). Layouts are drawn on a 720×1280 or 1280×720 canvas and scaled, so 1080×1920 and 1920×1080 look the same.
- **Setup on the Pi:** the agent on `localhost:8787` drives the first-run steps (Wi-Fi with an on-screen keyboard, then a pairing code and QR code that the owner scans to `/seo`).
- **Changes:** a scene changes with an ink-rule wipe. With `performance: lite`, or `?perf=lite`, it's a 280 ms crossfade and charts don't draw in.
  - The next scene is prepared underneath once the current one has settled, so a change only moves layers.
  - At most two things move at once: the progress line, plus the change or one entrance. A clock flip waits for a running scene change.
- **Touch:** tap pauses, and the scene resumes after the idle time. A swipe follows the finger and snaps. ← and → work as well.
- **Review without a device:** in development, `/ekraan?demo=1` builds the scenes from the live public endpoints. For a performance trace of a production bundle, build with `VITE_DISPLAY_DEMO=1` into a separate folder. Never ship that build.

## Household (`/kodu`, contract v8 phase 3)

- One page for the shared space: today's agenda, shopping and to-do lists, notes (pinned ones show on the displays), reminders with due notices, parcel links, members and invitations, and calendar connections.
- **Writes** refetch the space afterwards; ticks, pins and pauses change on screen immediately. A `409 VERSION_CONFLICT` says someone else changed it and shows the newest state.
- **Parcels** are honest links to the carrier's tracking page. No carrier offers a free status API, so the page never shows a status.
- **Calendars** are private by default. Sharing with the household and showing on displays are separate switches. Google and Outlook buttons stay disabled until the server has provider keys; a public ICS link always works.
- Invitations need SMTP and a verified e-mail on the server; the page says which one is missing.

## Automation (`/automaatika`, contract v8 phase 2)

- Connect Home Assistant (public HTTPS, or a home-network address through your Pi) or Shelly Gen2+ devices found by the Pi. Tokens are sent once and never shown again.
- Rules run a load in the cheapest final-price hours, charge a set amount, or only below a price cap. Each rule shows today's plan, the expected saving against random times, and one-hour on/off overrides. Monthly savings show measured numbers only.
- Nothing switches on automatically without the device-side safety timer; the page shows whether each connection is ready for automation.
- The server needs `INTEGRATIONS_KEY` for any connection. A real Home Assistant, Shelly or Pi has not been tested end to end.
