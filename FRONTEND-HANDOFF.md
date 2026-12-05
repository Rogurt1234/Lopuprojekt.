# Hommik frontend handoff — API36

Backend ownership: `/backend`, `/device`, `/forecast`, `/integrations`, generated
`/packages/api-client` and the API contract. UI ownership stays with Claude.
[FRONTEND-TODO.md](FRONTEND-TODO.md) is the ordered page-by-page build plan.

Backend readiness is complete for API36. [The final report](backend/FRONTEND_READY.md)
records full database suites, all eleven HTTP states, real audit and clean
rehearsal results. [Machine evidence](backend/verification/frontend-ready-complete.json)
contains source fingerprints and artifact hashes. Frontend and physical-device
acceptance limits remain explicit below.

## Start from a clean checkout

Prerequisites: Node>=20.19, npm and Python>=3.12 for the optional forecast
service. Check out the owner's frontend in `/frontend` for local browser work;
this backend branch does not yet track that complete tree. The owner selected
local verification against the current frontend and owner-side CI integration.

```powershell
npm.cmd run setup
npm.cmd run dev:all
```

In another terminal:

```powershell
npm.cmd run doctor
```

Setup installs root/backend dependencies, builds the generated SDK, then installs
the frontend so its copied `file:../packages/api-client` contains `dist`. It
creates/migrates/seeds a new real development database without fixtures, and
prepares the forecast Python environment. It preserves existing data/environment
files. No manual deletion of the owner's database is needed for setup. Optional
provider keys/licences are listed in `backend/.env.example`; missing ones leave
the corresponding capability unavailable without taking down the API.

A fresh real database has no RSS observations until its first ingestion. Normal
`dev:all` starts configured jobs; when deliberately running with jobs disabled,
perform a real ingestion before expecting a populated feed. A cold unavailable
source returns its explicit error, never demo headlines.

Default real API: `http://127.0.0.1:3001/api/v1`; Vite: `http://localhost:5173`.
`/health` reports `mode:"real"`; `/ready` and `/health/ready` describe readiness.
The launcher can reuse a compatible existing service and says so in its output.
It does not silently replace an incompatible listener. A fresh forecast service
may be ready without a qualified model; consult its capability and FORECAST.md.

## Isolated demo and logins

Use the persistent, explicitly synthetic demo for UI development:

```powershell
npm.cmd run seed:demo
$env:PORT = '3102'
npm.cmd run dev:mock -- --demo
```

In a separate frontend terminal set its proxy before launching Vite:

```powershell
$env:VITE_API_PROXY_TARGET = 'http://127.0.0.1:3102'
npm.cmd --prefix frontend run dev
```

Stop/restart the existing Vite process yourself when changing its proxy. Cookies
are shared across ports on the same host; use distinct browser profiles for real
and demo sessions. Backend demo health must say `mode:"mock"`. Fixtures are
never a real-upstream fallback. The demo launcher pins its own database at
`backend/var/demo/demo.db` and stable ignored credentials; normal restarts
preserve user edits. Production refuses mock/demo seeding and serving.

Every following account uses **`Hommik-demo-2026!`**:

| Email                | Persona                                                              |
| -------------------- | -------------------------------------------------------------------- |
| mari@hommik.example  | Family owner, kitchen display and home automations                   |
| juri@hommik.example  | Family member                                                        |
| liis@hommik.example  | Family member                                                        |
| kati@hommik.example  | Single person, landscape office display                              |
| admin@hommik.example | Organization owner with five screens and an explicit site-admin role |

Devices include `fixture-wall-display`, `demo-office-display`,
`demo-unpaired-display`, and `demo-org-screen-1` through `-5`. Credentials are
not exposed in public catalogues. Technical maps login is disabled in persistent
demo. Seed accounts have completed onboarding; create a disposable account to
exercise registration onboarding.

`GET /demo/catalog` is authenticated and demo-only. Nine labelled preview
modules have `preview:true`, `actionable:false`; they do not enable missing
production product APIs. Real image storage/display sharing now has its own
capabilities, separate from the unfinished full photo product. Full details:
[DEMO.md](DEMO.md).

## Scenarios and time travel

```powershell
$base = 'http://127.0.0.1:3102/api/v1'
Invoke-RestMethod "$base/news" -Headers @{ 'X-Hommik-Scenario' = 'empty' }
Invoke-RestMethod "$base/electricity" -Headers @{
  'X-Hommik-Scenario' = 'negative-prices'
  'X-Hommik-Now' = '2026-12-24T07:30:00+02:00'
}
```

Selectors: `empty`, `stale`, `error-upstream`, `error-not-configured`, `slow`,
`breaking-news`, `negative-prices`, `no-tomorrow-prices`, `offline-device`,
`subscription-lapsed`, `night-mode`. Slow adds3seconds. Supported selectors
are echoed in exposed headers. OpenAPI's per-operation `x-hommik-development`
declares applicability; unsupported combinations retain ordinary behavior.
Actual validation, auth, capabilities and service errors always win. Real mode,
production, mutations and operational health ignore these presentation controls.

The clock uses an explicit ISO instant; calendar-dependent reads use the
user/device timezone. Fixture tomorrow prices appear at14:00 Paris time.
Security/expiry/lease/freshness clocks remain real. Missing dated tariffs/history
stay explicit gaps. Night-mode supplies23:30 Tallinn unless an explicit clock is
provided. Neither control alters source history or physical hardware.

Generated requests/hooks take `params.header['X-Hommik-Scenario']` and
`params.header['X-Hommik-Now']`. Keep controls inside each request so query
identity changes; reset pagination after changing them. SSE uses
`/stream?scenario=breaking-news` and the same clock header; the SDK accepts
`query.scenario` and `now`. Checkpoints bind controls, actor, viewport, generation
and symbols. Clear checkpoints/snapshots when those change. Empty streams send
comments; normal subscribers never receive scoped scenario messages.

## Simulate a fleet

```powershell
npm.cmd --prefix backend run device:simulate -- --base=http://127.0.0.1:3102 --count=3 --pair=mari@hommik.example --once
npm.cmd --prefix backend run device:simulate -- --base=http://127.0.0.1:3102 --count=3 --pair=mari@hommik.example --interval=30
```

The first completes one cycle; the second runs until Ctrl+C. Registrations are
persistent and reused on restart; reducing count preserves extras. Simulated
screens register/pair, heartbeat, receive feeds and submit scene engagement.
New screens alternate portrait/landscape. Hardware remains unknown, and the CLI
never acknowledges physical actions. Auto-pair requires the verified local demo;
it does not claim transferred devices. Ctrl+C revokes only the CLI-owned session.
Stop the loop to exercise the actual offline threshold; the offline scenario is
an immediate presentation preview. See backend/FRONTEND_SIMULATOR.md.

## Contracts and generated client

Authoritative generated OpenAPI3.1: [backend/openapi.json](backend/openapi.json),
served at `/api/openapi.json`; its Zod source is in `backend/src/api`.
[CONTRACT.md](CONTRACT.md) records versioned decisions before implementation.
[API_EXAMPLES.md](backend/API_EXAMPLES.md) gives curl examples for every endpoint.
Current manifest:338 operations/hooks including the stream operation,21 typed
SSE event names. Its schema hash is in
[manifest.generated.json](packages/api-client/src/manifest.generated.json).

```powershell
npm.cmd run client:generate
npm.cmd run client:check
npm.cmd run client:test
npm.cmd run client:build
```

Import fetch/types from `@hommik/api-client`, React hooks/provider from
`@hommik/api-client/react`. Short aliases such as `useNews` and complete generated
names are available; the manifest is the exact inventory. Native helpers retain
native shapes. V2-suffixed helpers pin the canonical media type and return typed
Resource envelopes with freshness, section statuses, cursor pages, locale and
explicit Money. Money-suffixed inputs are available only where published.
Never cast one representation to another. Six-language UI locale is independent
of supported source/content-language preferences.

Use capabilities for features, reasons, dependencies and limits. Scope queries
to the current account/owned device/authorized organization. SDK auth transitions
rotate its private scope; external cookie/device credential changes require
`changeAuthentication` or `rotateScope`. Do not persist private query caches or
signed image URLs. Device requests use only Pi's permitted local routes and the
current captured generation; canonical/private image operations are online-only.

`createHommikStream`/`useStream` provides typed subscriptions, heartbeat/reconnect,
`Last-Event-ID`, resync handling and scoped checkpoints. Subscribe by event name;
dispose on scope/unmount and refresh snapshots after expired history. SDK guide:
[packages/api-client/README.md](packages/api-client/README.md).

## Errors and new support APIs

All HTTP errors use `{error:{code,message,details?,retryAfter?}}` and a meaningful
status. [backend/ERRORS.md](backend/ERRORS.md) lists all246 reviewed HTTP codes,
statuses and meanings; OpenAPI `x-hommik-errors` and SDK `httpErrors` carry the
same catalogue. SDK transport/SSE failures have their separate documented codes.
Handle `HommikApiError` fields; use retryAfter/requestId without exposing secrets.
Do not retry validation/auth/configuration failures as provider outages.

| Consumer        | API                                               | Detail                                                                                                                           |
| --------------- | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Settings        | GET `/settings/schema`                            | 16 sections/87 native writable fields, six-language copy/defaults/bindings/dependencies; saved values read separately            |
| Activity        | GET `/me/activity`                                | Recorded typed histories, current ACL/generation fences, signed cursors; uncovered payment/tracking/install histories explicit   |
| Search          | GET `/search`                                     | Typed page/setting/command/story/stock/country/stop/household targets; command confirmation and independent resultCursor         |
| Images          | `/img`, `/img/info`, owner/device image routes    | Bounded resize/WebP/AVIF/blurhash, safe public cache, encrypted private assets, quota and session/generation/revision-bound URLs |
| Localization    | GET `/i18n/{lang}`                                | 820 identical keys in six languages, version/hash, CI missing/damaged-key checks; path locale authoritative                      |
| Error reporting | POST `/client-errors`, GET `/admin/client-errors` | Rate-limited sanitized local reports; known route/name/bundle positions, no raw message/stack storage; admin filters/retention   |

## Verification commands and limits

```powershell
npm.cmd test
npm.cmd --prefix backend run contract:check
npm.cmd run client:check
npm.cmd --prefix backend run audit:scenarios
npm.cmd --prefix backend run test:e2e:demo
npm.cmd --prefix backend run test:e2e
```

The backend test wrapper creates hash-bound isolated databases; never run raw
backend Vitest against development data. Scenario audit creates its own isolated
HTTP server/fixtures; browser scripts create isolated API/agent/Vite instances.
Do not run the two browser suites together (they share test ports). Real audit
uses `npm --prefix backend run audit:api -- --base=http://127.0.0.1:3001`; inspect
its documented write workflows and use the isolated qualification environment.

Clean setup/import/frontend build and doctor passed on the recorded local
checkout. Clean browser rehearsal passed11 demo states and5 product/agent flows.
The dev:all rehearsal started a fresh real API and forecast service and explicitly
reused the owner's existing5173 frontend; browser suites separately started the
clean copied frontend on4180. This is a local clean checkout on the same Windows
machine, not a second physical computer or hosted CI run.

Missing provider credentials/licence approvals, model qualification gaps,
unfinished product modules, whole-page UI acceptance and Raspberry Pi hardware
checks remain explicit operator/frontend work. See PROGRESS.md, DATA-SOURCES.md,
FORECAST.md and the ordered frontend plan. No external delivery, real payment,
relay action, provider account signup or OTA install was performed.
