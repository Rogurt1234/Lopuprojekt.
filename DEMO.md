# Frontend demo environment

This isolated development dataset contains synthetic observations. Production
commands refuse to seed or serve it. Do not enter real private information into
demo accounts. Real upstream failures never fall back to these fixtures.

## Run

Start PostgreSQL with `docker compose up -d db` and run `npm run setup` from the repository root. Then run:

```powershell
npm.cmd run seed:demo
$env:PORT = '3102'
npm.cmd run dev:mock -- --demo
```

The explicit port avoids inheriting the real server's `PORT` from `.env`. Without
a configured port the demo defaults to 3102. The API is
`http://127.0.0.1:3102/api/v1`; `/health` reports mock mode and disabled jobs.
Point the frontend's existing `VITE_API_PROXY_TARGET` at that origin and restart
Vite. Use separate browser profiles for parallel real/demo logins: cookies are
shared between ports on the same host. No frontend source change is required.

The owned PostgreSQL database is `hommik_demo`. Ordinary mock runs use
`hommik_mock`. Set `LOCAL_POSTGRES_URL` to use a different local port or role.
Stable random secrets live in
ignored `backend/var/demo/local-secrets.json`. The launcher pins mock mode,
disables live ingestion/outbound delivery, and never accepts the real `DATABASE_URL`.
Existing SQLite demo files are retained as archives.
Keep the secret file with its demo database across restarts.

Local mock home-action/refresh, automation-planning and household workers stay
active to process simulated interactions. They use fixture providers. This is
the existing mock exception to `JOBS_ENABLED=false`; live source jobs stay off.

Ordinary restarts preserve preferences, notes and device ownership. Explicit
seeding refreshes named seed records while preserving unrelated records. A bad
completion marker or secret file causes a refusal rather than an implicit reset.
`npm --prefix backend run db:seed:demo` remains a compatibility alias.

Plain `npm --prefix backend run dev:mock` retains its ordinary fixture dataset
and existing Mari/Jüri/maps logins. Its restart behavior differs from persistent
`--demo`. All fixture HTTP serving still requires `dev:mock`.

## Logins

Every account uses **`Hommik-demo-2026!`** and has completed onboarding.

| Email                | Persona             | Access                                                 |
| -------------------- | ------------------- | ------------------------------------------------------ |
| mari@hommik.example  | Mari, family owner  | Shared kitchen, household and home automations         |
| juri@hommik.example  | Jüri, family member | Shared household                                       |
| liis@hommik.example  | Liis, family member | Shared household                                       |
| kati@hommik.example  | Kati, single person | Own landscape office display                           |
| admin@hommik.example | Organisation owner  | Five organisation screens and explicit site-admin role |

Five logins cover the three-person family, single person and organisation
administrator. Organisation membership alone grants no site-admin permission.
Technical `maps@hommik.example` is disabled in this persistent demo runtime.

Devices: `fixture-wall-display` (portrait kitchen), `demo-office-display`
(landscape office), `demo-unpaired-display` (no owner), and
`demo-org-screen-1` through `demo-org-screen-5`. Exactly two personal displays
are paired. Device credentials are not published in the catalogue or this file.

## Data and previews

The seed includes lists, notes, reminders, calendar connections, manual parcel
bookmarks, Home Assistant/Shelly fixtures, an automation schedule and savings,
read/unread notifications, and 30 local days of prices, forecasts and engagement.
Synthetic savings use the dated final tariff/network/VAT calculator. Synthetic
forecast history is not production backtest evidence.

`GET /demo/catalog` requires a signed-in seed account and returns only its private
preview snapshot with `Cache-Control: private, no-store`. Generated operations
are `getApiV1DemoCatalog` / `useGetApiV1DemoCatalog` after client regeneration.
Nine modules cover solar, loan, generated abstract WebP photos, support, RMA,
referrals, subscription, organisation management and all eight parcel statuses.

Every preview has `preview:true`, `actionable:false` and
`unavailableReason:"NOT_IMPLEMENTED"`. These are layout fixtures, not production
CRUD, photo uploads, payments, support delivery or automatic tracking. Existing
capabilities stay unavailable for the missing product APIs; show their localized
reasons in production. Real parcels remain manual bookmarks because no verified
free automatic tracking source is configured. The loan fixture declares its
synthetic reference interest rate.

Outside explicit `--demo`, the endpoint returns 404, including ordinary mock mode.
Inside demo it returns 401 without a session and 404 for an account without a seed
snapshot. Contract 28 and `backend/src/mocks/data/` contain exact examples.

```powershell
$base = 'http://127.0.0.1:3102/api/v1'
$login = @{ email = 'mari@hommik.example'; password = 'Hommik-demo-2026!' } | ConvertTo-Json
Invoke-RestMethod "$base/auth/login" -Method Post -ContentType 'application/json' -Body $login -SessionVariable demoSession
Invoke-RestMethod "$base/demo/catalog" -WebSession $demoSession
```

## Verify

```powershell
npm.cmd --prefix backend run verify:demo
```

This explicitly refreshes the isolated seed, exercises all five logins,
native/canonical previews, unavailable capabilities, site-admin separation,
household/screens/generations, encrypted scopes, 30-day history, restart
preservation and repeat seeding. It removes its verification-owned note and
writes a timestamped report in `backend/verification/`.

## Development clock

In explicit mock/demo mode, GET requests accept a request-local business clock:

```powershell
Invoke-RestMethod "$base/nameday" -Headers @{ 'X-Hommik-Now' = '2026-12-24T07:30:00+02:00' }
Invoke-RestMethod "$base/electricity?day=tomorrow" -Headers @{ 'X-Hommik-Now' = '2026-12-24T16:30:00+02:00' }
```

The accepted instant is echoed in `X-Hommik-Now` as UTC. Names/holidays and
business-day defaults use that instant; canonical `tz` still controls shared
read calendars. Private digests, agendas and display plans use the owner's
timezone. Clocked mock electricity replays the seeded daily curve in memory,
including 23/25-hour DST days, and uses the dated network/fees/VAT. Tomorrow's
fixture appears at 14:00 Paris time. Dates without verified tariffs return an
error; stored forecast dates outside the fixture range remain missing.

Sessions, timeouts, rate limits, cache expiry, job leases, device ownership,
freshness and security timestamps keep real time. Clocked digests/calendars are
ephemeral and display-plan caches are separated from ordinary requests. No
prices are persisted or published. Real mode, production and writes ignore the
header. The UI can use its selected development instant to preview the clock
and the existing night-mode schedule; this does not change physical hardware.

## Scenario switcher

In explicit mock/demo mode, add `X-Hommik-Scenario` to a GET request:

```powershell
Invoke-RestMethod "$base/news" -Headers @{ 'X-Hommik-Scenario' = 'empty' }
Invoke-RestMethod "$base/electricity" -Headers @{ 'X-Hommik-Scenario' = 'negative-prices'; 'X-Hommik-Now' = '2026-12-24T16:30:00+02:00' }
```

States: `empty`, `stale`, `error-upstream`, `error-not-configured`, `slow`,
`breaking-news`, `negative-prices`, `no-tomorrow-prices`, `offline-device`,
`subscription-lapsed`, `night-mode`. The accepted selector is echoed and exposed
to the browser. Consult each OpenAPI operation's `x-hommik-development` for its
applicable states and explicit exclusions. Unsupported combinations retain the
ordinary result. JSON shapes are the same in native and canonical requests.
Actual validation, authorization and service errors always take precedence.
Operational health and every mutation keep their ordinary behavior. Real mode
and production ignore even invalid selectors.

`slow` adds three seconds before the read; `negative-prices` applies -50 EUR/MWh
before dated fees/VAT and preserves fixed contracts. `no-tomorrow-prices`
removes tomorrow's official observations while retaining model estimates.
Device states change presentation without altering ownership/settings/heartbeats.
`subscription-lapsed` changes only the private demo billing preview; actual
billing remains unavailable. Night mode supplies 23:30 Tallinn unless an explicit
clock was provided. Scenarios do not modify source history or publish ordinary
stream messages.

SSE accepts `/stream?scenario=stale&symbols=AAPL` (or the same header). `empty`
sends connection/heartbeat comments; `stale` emits a typed AAPL mock tick;
`breaking-news` uses an existing visible stored event; `negative-prices` emits a
typed publication snapshot. Reconnect ids bind scenario, clock, account/device,
generation, viewport and symbols. Reset snapshots/checkpoints on control changes.
Normal subscribers never receive scoped fixture messages. Unpairing, ownership
and session revocation remain authoritative in every state.

Generated requests/hooks accept `params.header['X-Hommik-Scenario']`.
`createHommikStream`/`useStream` accept `query.scenario` and `now`; include the
controls in the request/options so caches and reconnect checkpoints remain
separate. See [the client guide](packages/api-client/README.md).

## Simulated display fleet

With the demo server running, use another terminal:

```powershell
npm.cmd --prefix backend run device:simulate -- --base=http://127.0.0.1:3102 --count=3 --pair=mari@hommik.example --once
npm.cmd --prefix backend run device:simulate -- --base=http://127.0.0.1:3102 --count=3 --pair=mari@hommik.example --interval=30
```

The first command completes one cycle; the second keeps running until Ctrl+C.
Each display registers once, pairs to the chosen demo persona, sends a heartbeat,
receives its authorized feed and records one returned scene without a claimed
viewing duration. Newly paired displays alternate portrait/landscape. Unknown
hardware measurements stay null. Server actions are not executed/acknowledged.

Count is 1–100, default 1; interval is 5–3600 seconds, default 30. Work is bounded
to four simultaneous displays. Actual API rate limits still apply, especially
while registering a large fleet; Retry-After is respected. Real/production or
non-demo auto-pair targets are rejected. `--pair` accepts only the five demo
persona emails above, on a loopback mock/demo server. The CLI logs out its own
session on exit and does not print passwords, session cookies or device tokens.

Credentials are private local files in ignored `backend/var/device-simulators/`,
scoped by server/persona. Restarting reuses displays and preserves later fleet
edits; reducing count preserves extras. Unpair simulator displays through the
normal account/fleet API when desired. A transferred display cannot be claimed
by its previous demo persona. No physical display or household relay is used.

Omit `--pair` for manual pairing: the CLI prints the existing expiring code/link,
sends unpaired heartbeats and starts feed/engagement after pairing. A single
manual simulator may adopt the older `backend/var/device-simulator.json` without
changing that file. Do not copy credential files to the frontend or commit them.
Empty/error/stale-generation feeds never generate invented engagement. A cycle
with an API/schema failure reports it and `--once` exits unsuccessfully.
