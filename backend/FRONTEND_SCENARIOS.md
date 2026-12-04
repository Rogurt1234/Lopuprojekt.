# Development scenarios — Contract 30

Contract and fixtures preceded implementation in bb7aa85, 0378bd8 and 9c48167.
The app now supports all eleven explicit mock/demo read states, with an exact
324-operation applicability policy in OpenAPI. Native and canonical response
shapes remain unchanged. Production, real mode, mutations and operational
probes retain their ordinary behavior.

Response validation and canonical signed-cursor verification run before
simulation. Genuine input, authentication, authorization, capability and service
errors remain authoritative. Native/canonical fixtures cover each state.
Negative prices enter the existing dated fee/VAT calculation; forecasts retain
uncertainty spreads and fixed contracts. Missing tomorrow removes official
observations without removing model estimates. Display views preserve stored
settings, ownership generations and real heartbeats. Lapsed subscription applies
only to the read-only private demo billing preview.

Scoped stream fixtures use typed durable messages with real numeric replay ids
and retention. Their origin binds scenario, clock, timezone, actor/device,
generation, viewport and symbols. Normal subscribers and price-tick throttles
exclude these messages; real startup rejects a database containing them. Empty
streams remain comment-only. Device ownership is checked before opening/sending
and on heartbeats; mandatory unpair/pair control and session revocation remain
authoritative. The SDK binds reconnect checkpoints and React stream identity to
scenario and clock as well as account/viewport.

No migrations, dependencies, UI changes, real source-history substitutions,
hardware commands or external deliveries are part of this increment.

## Qualification

The first actual HTTP run passed 12/16. Four test assumptions were corrected:
native weather has no `lang` query, inaccessible devices return 404, and canonical
catalogues use `pageSize`. The corrected combined HTTP/SSE run passed 29/29;
its initial log is retained. The first transport typecheck caught two nullable
Prisma JSON test assignments, corrected with explicit stored-payload types.

Native/canonical example/view, clock and parser checks passed 6,559. These are
schema/example checks, separate from actual HTTP tests. The SDK passed 54 tests
in ten files. Backend and SDK typechecks/builds pass; generated drift covers
324 operations/hooks and all 21 stream event types.

Broader focused regression gates pass: SQLite 6,981 tests in 17 files, with the
PostgreSQL-only commit-order race intentionally skipped; PostgreSQL 6,982 in the
same 17 files, including that race. Complete route/example coverage, generated
drift, full backend formatting and six-language validation pass. Logs are retained
under `verification/frontend-scenario-*`. The frozen compiled real audit passes
389/389 across all 324 operations, including valid/invalid ignored scenario
selectors. Its [full table](verification/audit-frontend-scenarios-real.md) records
statuses, counts, freshness, latency and schema checks. Optional unavailable
providers retain their documented genuine errors/cached real data.
Full actual HTTP per-operation/per-scenario qualification remains the later
Phase 2.6 gate; this report does not claim that gate or complete frontend readiness.

Usage: [DEMO.md](../DEMO.md), [client guide](../packages/api-client/README.md).
