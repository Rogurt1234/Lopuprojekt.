# Contract 28 preparation: explicit frontend test runtimes

Draft only; not an implemented API. Promote the reviewed shapes and exact JSON
fixtures into root `CONTRACT.md` before implementing a handler or changing a
runtime response. Contract 27 remains the current generated API.

## Demo launcher and persistence

`npm run seed:demo` creates or updates an isolated
`backend/var/demo/demo.db`. `npm run dev:mock -- --demo` serves it on port 3102
unless `PORT` is explicitly supplied. The existing plain `dev:mock` remains the
ordinary fixture runtime. All fixture HTTP serving still requires `dev:mock`.

Both launchers refuse a resolved production environment before database/client
commands. They pin `MOCK_MODE=true`, disable jobs/outbound delivery, and never
accept an arbitrary database URL. `DEMO_MODE` defaults false and requires mock
mode plus the owned demo path. A stable ignored secret file keeps local sessions
and encrypted integration fixtures usable across restarts. It is not a public
fixture. A demo-ready marker makes ordinary restarts preserve user edits; only
the explicit seed command updates named seed records. Do not remove unrelated
records or reuse a real database.

Five independent logins resolve the requested persona count:

| Email                | Persona                                        | Site role |
| -------------------- | ---------------------------------------------- | --------- |
| mari@hommik.example  | Family owner                                   | user      |
| juri@hommik.example  | Family member                                  | user      |
| liis@hommik.example  | Family member                                  | user      |
| kati@hommik.example  | Single person                                  | user      |
| admin@hommik.example | Organisation owner and demo site administrator | admin     |

The shared development password is `Hommik-demo-2026!`. Organisation membership
alone grants no site-admin access; the last account has both explicit roles.
Technical fixture users are disabled for login. Three personal devices mean two
paired devices and one unpaired device; five additional screens belong to the
organisation. Device credentials stay private to the simulator/seed process.

## Scenario protocol

The proposed development header is `X-Hommik-Scenario`, with the same enum in
`GET /stream?scenario=`:

```
empty | stale | error-upstream | error-not-configured | slow |
breaking-news | negative-prices | no-tomorrow-prices | offline-device |
subscription-lapsed | night-mode
```

Controls require explicit isolated mock/demo mode and a non-production
environment. They do not enable fixtures in real mode. Production ignores them
without changing authentication, data provenance, errors or availability.
Invalid controls in the opted-in development runtime return a schema-valid 400.
All affected responses use `Cache-Control: private, no-store`, vary on the
development header, and identify the applied scenario in a response header.

Every operation needs a declared applicability entry. Identity/authentication,
resource ownership, generation, input validation and permission denials remain
authoritative. Scenarios cannot replace a 401/403/404 with fixture success.
Mutation scenarios run before side effects; no committed write is presented as
a simulated failure. Protocol/configuration routes, no-content and binary
responses explicitly declare which scenarios apply. `empty` clears declared
collections and their cursors only; it cannot erase required object identities.
The `stale` scenario preserves observation timestamps. Electricity scenarios
recompute final prices, current slot, availability and cheapest windows together.

SSE scenarios use separately scoped replay history. The `Last-Event-ID`
checkpoint is bound to the scenario/filter/authentication scope. Scenario frames
must never be broadcast to ordinary subscribers or other users.

## Business clock protocol

`X-Hommik-Now` accepts an ISO 8601 instant with an explicit offset, for example
`2026-12-24T07:30:00+02:00`. It is enabled only in the same isolated development
runtime. Local day selection uses the existing resolved user/device timezone.

Only declared business-calendar decisions use the request-local clock:
publication cutoffs, digest day, holidays, planner day selection and display
day/night mode. Session/cookie expiry, authentication signatures, rate limits,
job leases, cache TTLs, signed cursor validity, audit security timestamps and
provider request timeouts always use real time. No process-global clock patch.
Concurrent requests with different clocks must remain isolated. Simulated feed
plans must not be stored in a real device's ordinary private plan cache.

## Missing-domain fixture decision still open

The current backend does not implement private photo, solar-setup, loan,
support-ticket, RMA, referral, subscription or organisation-management APIs.
Their existing `NOT_IMPLEMENTED` capabilities must remain honest. A typed,
explicitly marked demo preview catalogue could make those layouts testable, but
cannot claim real CRUD, payments, production photo privacy or support delivery.
Do not silently enable a capability merely because a seed record exists.
