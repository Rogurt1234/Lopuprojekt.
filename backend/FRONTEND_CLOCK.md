# Request-local mock/demo clock

Contract 29 and three exact response fixtures plus two DST boundaries were
committed first in `25c37b5`. The clock adds one optional GET header and keeps
the existing JSON DTOs and all 324 operations.

`X-Hommik-Now` enables business-date previews only in explicit non-production
mock/demo mode. The shared Zod input also generates its OpenAPI schema. The
server echoes accepted UTC in the exposed response header and varies reads by
that header. Real mode, production and mutations ignore it. Authentication,
timeouts, TTLs, job leases, freshness and owner leases retain real time.

Canonical timezone negotiation preserves the request clock. Private display
and digest data run in a cloned owner-calendar context, keeping their existing
timezone policy while the outer resource reports the caller's presentation
timezone. Concurrent requests do not mutate one another's context.

Clocked prices replay the isolated database's seeded daily curve in memory,
with consecutive UTC slots between the selected local midnights. The declared
fixture publication time is 14:00 Paris time. Dated network rates, fees and VAT
still apply to the requested slot. Missing tariffs produce an error. Replayed
prices never enter history, normal caches, jobs, notifications or publication.
Clocked digests and calendar snapshots/holiday calculations are ephemeral;
display plans have a clock-specific cache namespace and real-time leases.

Generated native/V2 GET types and hooks accept
`params.header['X-Hommik-Now']`. Query keys distinguish clock values. Setup and
usage are in [DEMO.md](../DEMO.md), [backend README](README.md), the
[client README](../packages/api-client/README.md) and
[frontend work plan](../FRONTEND-TODO.md).

## Accepted verification

| Check                                       | Result                               |
| ------------------------------------------- | ------------------------------------ |
| SQLite focused regression                   | 426 passed, 14 files                 |
| PostgreSQL overlapping regression           | 426 passed, 14 files                 |
| SDK                                         | 51 passed, 10 files                  |
| Actual mock/demo and real HTTP clock checks | 13/13                                |
| Frozen compiled real endpoint audit         | 386/386, complete                    |
| Route/example/SSE coverage                  | 324 operations, 21 events, complete  |
| Backend/client typechecks and builds        | passed                               |
| Generated client drift                      | passed                               |
| Full backend format check                   | passed                               |
| Localization inventory                      | 242 HTTP codes, 6×525 catalogue keys |

The focused regressions include ordinary endpoint behavior, schema
representations, session expiry, invalid headers, real/production refusal,
concurrent requests, explicit-date precedence, canonical timezone preservation,
private owner-calendar isolation, fixture publication, missing tariffs,
23/25-hour DST days, ephemeral storage and separate display-plan caches.

Evidence:
[SQLite](verification/frontend-development-clock-final-sqlite-tests.log),
[PostgreSQL](verification/frontend-development-clock-postgres-tests.log),
[SDK](verification/frontend-development-clock-sdk-fixed-tests.log),
[live HTTP table](verification/frontend-development-clock-http.md),
[complete real audit](verification/audit-frontend-development-clock-real.md),
[route coverage](verification/frontend-development-clock-contract-check.log),
[format](verification/frontend-development-clock-format.log),
[localization](verification/frontend-development-clock-localization.log).

The earlier 19/20 run is preserved. Its failing assertion expected an invented
`meta.timezone` wrapper; the contract's top-level `timezone` and returned local
date were correct. A typecheck also caught unchecked cookie-array indexing in
the test setup, which now validates the array. Neither was accepted as a pass.

Stored forecasts outside their seeded range remain missing; publisher dates
and weather observations are not rewritten. Historical/future tariff coverage
is finite. The UI can use its chosen clock to preview the existing night-mode
schedule; no physical display was controlled. This is the clock dependency of
Phase 2, not completion of the scenario switcher, simulator or final clean
handoff gates.
