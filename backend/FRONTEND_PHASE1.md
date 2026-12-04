# Frontend-readiness Phase 1 qualification

Runtime candidate: `531d7bd5e6fad3cb015370368487d63b7e665f51`.
Status: complete. [Machine-readable evidence](verification/frontend-ready-phase1-complete.json)
records both complete suites, strict real audits, browser results and artifact hashes.

## API foundation

- OpenAPI 3.1 covers 323 mounted operations and 21 typed stream events, with
  validated examples, stable operation ids and generated-client drift checks.
- `packages/api-client` provides typed fetch functions, TanStack Query hooks and
  scoped SSE reconnect/replay. Canonical JSON and Money inputs are explicit
  negotiated representations; existing v1 callers retain their wire format.
- Six presentation languages, cursor pagination, freshness/source metadata,
  aggregate section states, timezone handling and an error catalogue are
  documented in Contract 27. Source articles and user text are not translated by
  the presentation layer.
- Capabilities expose 67 items with reasons, current authenticated scope and
  limits. Missing product APIs remain `NOT_IMPLEMENTED`; the existence of demo
  data does not turn them into available production features.
- Device agent 7.2.10 forwards canonical requests and Money inputs on its current
  allowlist, fences ownership/generation races and keeps native offline caching.

## Integration fixes

Stored story/event reads no longer synchronously rebuild projections. Their
freshness markers distinguish unfinished, failed and overdue producers. Real
mode quarantines fixture-only and mixed-origin story projections, including
cached map and digest references. Event pages hydrate article references in one
batch while preserving saved flags and current visibility checks.

Migration 42 adds the missing article/story and fetch-time indexes for both
providers. An independent real-data query fell from 4,828 to 93 ms for stories
and 1,892 to 8 ms for events, with identical returned ids. A consistent online
SQLite backup was retained before migration; the database was not reset. These
measurements do not prove the cause of the historical disconnected engine or
the owner of an earlier transient SQLite lock. The 10-read HTTP sample still
has p95 around 205/222 ms and does not qualify the later 150 ms load target.

Stale but valid stored events now populate the derived news map cache without
changing event timestamps or falsely recording upstream success. Incomplete
test fixtures that depended on GET-side synchronization were corrected, and
provenance checks now exclude their own untrusted ids while allowing unrelated
real records retained by other tests.

## Evidence

| Gate                        | Current result                                 | Evidence                                                            |
| --------------------------- | ---------------------------------------------- | ------------------------------------------------------------------- |
| Clean locked setup          | Passed                                         | `verification/frontend-ready-phase1-fresh-setup.log`                |
| Clean real `dev:all`        | Running; readiness 200                         | `verification/frontend-ready-phase1-fresh-dev.log`                  |
| Clean doctor                | Passed; optional configuration warnings remain | `verification/frontend-ready-phase1-fresh-doctor.md`                |
| Complete clean SQLite tests | 2,272 passed; 2 expected skips                 | `verification/frontend-ready-phase1-fresh-test-stored-layer.log`    |
| Complete PostgreSQL tests   | 2,270 passed; 4 expected skips                 | `verification/frontend-ready-phase1-full-postgres-stored-layer.log` |
| Browser E2E                 | 5 passed                                       | `verification/frontend-ready-stored-layer-e2e.log`                  |
| Main strict real audit      | 383/383 passed on retry                        | `verification/audit-frontend-ready-stored-layer-source-retry.md`    |
| Clean strict real audit     | 383/383 passed on retry                        | `verification/audit-frontend-ready-phase1-fresh-source-retry.md`    |

The fresh checkout initially installed candidate `980a861`, then checked out the
current candidate and applied migration 42. Dependency lockfiles did not change
between those candidates. Its environment/database are independent; the owner's
frontend was copied locally without source edits. The owner now has committed
frontend source on `claude/frontend-all`; remote E2E needs that source included
in its checkout. This backend branch does not yet track `frontend/src`.

The clean database was warmed through actual news, weather, currency and
electricity providers: 1,110 real articles, 42 events and zero fixture articles.
The worker reported best-effort quality-observation warnings, so this is not a
claim that every quality metric was written successfully. The warm-up evidence
is `verification/frontend-ready-phase1-fresh-real-warm.json`.

The first current-candidate audits failed: main 381/382 and clean 372/382, with a
calendar destination-resolution error and missing cold stock data. Those full
tables remain preserved. Later direct public-source and SSRF-safe backend probes
all succeeded; both unmodified audits then passed 383/383. No status expectation,
request deadline or fixture-fallback rule was relaxed. Transient connectivity is
consistent with these observations; the exact network failure was not captured.

Earlier stopped full gates remain failed/unqualified evidence, not passing
runs. Fixture-heavy setup hooks allow 60 seconds after measured setup exceeded
the former 30-second limit; HTTP request deadlines were not increased.

## Remaining work

Both complete database gates passed. SQLite's skips are the PostgreSQL-only
stream race and the opt-in live electricity check; PostgreSQL skips three
SQLite-only checks and that live check. Phase 2 runtime implementation, Phase 3
UI-support APIs and Phase 4 handoff remain due. Contract 28 specifies the next
demo increment before implementation. The other preparation documents under
`specifications/` remain drafts, not shipped APIs.
No UI source, provider credentials, production delivery, OTA or hardware action
was changed by this increment.
