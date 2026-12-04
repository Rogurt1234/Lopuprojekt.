# Isolated mock contract audit

Contract-first 3395b89 specifies the test-only mode and owned matrix harness.
The default audit remains real-only. Mock mode requires NODE_ENV=test,
MOCK_MODE=true and a database-bound TEST_DATABASE_ISOLATED hash, plus independent
mock server health. The harness creates a new local database, uses the actual
demo producers and serves the same HTTP app/service modules as dev:mock. Each
state gets a fresh app/rate-limit context. It enables no provider ingestion,
physical device or external mail/push delivery. Cleanup checks the exact newly
owned path; normal/demo databases and protected recovery artifacts are preserved.

Ordinary read setup supplies actual ids/cursors. Selected-state native and
canonical companions validate the published schemas; writes carry the selector
once through their normal workflow. Genuine errors and unsupported states retain
their real outcomes. Error-state code checks distinguish simulation from a
pre-existing provider failure. Empty collections/cursors, stale flags, negative
spot slots and lapsed demo billing get state assertions. SSE checks typed frames
or the explicit empty connection state. Dedicated stream tests additionally
qualify heartbeat/isolation, reconnection and ownership-generation changes.

Only passing requests that actually carried the header/query count toward the
324-operation scenario inventory. Ordinary setup snapshots do not count. A failed
or partial state stops the harness and leaves the full matrix unqualified.
Timestamped JSON/Markdown tables retain status, item count, newest timestamp,
stale flag, latency, schema result, scenario and representation. All failures and
interrupted runs are retained.

## Current checkpoint

The ordinary mock audit passes387/387 across all324 operations. The first run
passed385/387: two audit expectations assumed real-only behavior. A mock household
invitation correctly queues with202; a nonexistent mock narration audio id
correctly returns404. Those expectations now reflect the existing services, and
the narration workflow selects an actual visible fixture event. No serving API
behavior changed. Audit guards/schema invariants pass31 focused tests in three
files. Initial typecheck failures (nullable metric inference and a Zod union
refinement type) are corrected with explicit types; evidence is retained.

The first empty matrix stopped at790/814 with318/324 passing selected-state
operations. It exposed alphabetic policy lookup selecting parameter paths before
static market/savings routes, plus audit rejection of canonical validation-error
details. Contract/route fixtures77bf4cb specified literal precedence before the
fix. Policy lookup now selects static paths first; audit validation uses each
representation's own error schema. All324 resolution probes and populated static
HTTP regressions are included in6,905 passing checks/four files on each database.
Typecheck passes. These fix development routing/tooling; real-mode selectors remain
disabled and JSON shapes are unchanged.

The complete eleven-state native/canonical HTTP matrix has restarted. It is not
yet qualified. Phase3 UI-support APIs and the final clean dev:mock/browser
rehearsal remain pending. See [README.md](README.md) for commands.

Current matrix on9ed7e7b: empty808/808 and stale808/808 pass, each with324 actual
selected-state operations and both representations. Their full tables are
[empty](verification/audit-mock-scenarios-1796425907630-empty.md) and
[stale](verification/audit-mock-scenarios-1796425907630-stale.md). The remaining
nine states and complete SQLite/PostgreSQL suites are running. No full-matrix or
full-suite success is claimed at this checkpoint.
