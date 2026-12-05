# Isolated mock contract audit

Final API30 qualification passes: all eleven states808/808 each,8,888/8,888 total,
with324 actual selected-state operations per state. SQLite9,291+2 expected skips,
PostgreSQL9,289+4 expected skips, real389/389, SDK54 and browser11+5 also pass.
See [Phase2 report](FRONTEND_PHASE2.md) for the table and source boundaries, and
[the hashed gate](verification/frontend-ready-phase2-complete.json) for all evidence.
The checkpoints below are retained history. Contract31 settings preparation is
separate and not registered in the qualified API30 app.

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

Subsequent checkpoint: error-upstream808/808 and error-not-configured808/808 also
pass with324 selected-state operations each. Slow has419 deliberate3-second
delays (20.95 minutes minimum); the full matrix remains incomplete. The default
compiled real audit on the same serving code passes389/389, and SDK54, route
coverage and localization pass.

The first full database suites were stopped unqualified. A forecast test deleted
one fixture snapshot and assumed none remained after the new30-day demo history;
it now tests production origin filtering with fixtures retained. The simulator
HTTP test had also seeded the entire persistent demo, changing shared technical
fixture ownership/disabled state. Its setup now uses ordinary fixtures plus an
owned persona/catalogue, preserves existing accounts, and checks that the
technical account/rule remain intact. Initial focused setup-collision evidence
is retained. Corrected focused gates precede the full-suite restart. These are
test changes; serving code, real audit and the running matrix are unchanged.

The corrected four-file isolation sequence passes34/34 on each database, with
typecheck passing. Ordinary seeded personas are reused without overwriting
existing accounts; only newly owned users/cache/device records are removed.
The technical account and its automation retain their original enabled/owner
state. The initial corrected-setup attempt collided with an already seeded
persona; that failed evidence is retained. Complete suites will restart after
this test-only correction is committed. Serving modules still match9ed7e7b.

Backend CI now has eleven independent mock-contract jobs. Artifact selection
accepts exactly one newly generated manifest with the expected scenario; tracked
historical reports cannot masquerade as that run. Four local checks validate
YAML/matrix coverage, selection of fresh failure evidence, wrong-scenario rejection
and ambiguity rejection. Hosted CI has not run. The job needs no frontend files;
the separate frontend checkout requirement remains with its owner.

The second matrix stopped unqualified at808/814 in slow. Six binary/redirect
operations support slow, but the audit omitted the header because those routes
have no JSON companion request. Their ordinary responses passed; the selected
operation inventory correctly rejected the omissions. The corrected audit sends
the selector directly on these routes and checks the delay. Typecheck and six
actual demo HTTP probes pass, measuring3.01–3.04s with the echoed selector.
Missing/invalid resources retain their genuine400/404; these focused probes
qualify header/delay behavior, not positive binary payloads. The complete retry
uses prefix mock-scenarios-1796428156637. Serving/test modules are unchanged;
neither this focused check nor the prior four passing states completes Phase2.
The [failed full table](verification/audit-mock-scenarios-1796425907630-slow.md),
[unqualified manifest](verification/mock-scenarios-1796425907630.json) and
[direct probes](verification/frontend-phase2-direct-scenario-probes.json) are retained.

Complete database retries pass on serving/test source ab8b470: SQLite9,291 passed
with2 expected skips/170 files (1,301.97s), PostgreSQL9,289 passed with4 expected
skips/170 files (1,165.80s), exits0. The only later code changes are audit and
browser-test tooling; serving modules and Vitest test files are unchanged.
`npm run test:e2e:demo` owns a new demo database and uses the existing frontend
through Vite. Its final eleven-state run passes11/11 (32.7s), validating
representative native/canonical JSON and ordinary reset. This is a browser
transport/state rehearsal, not a finished-UI claim. CI now runs it after the five
existing product/agent flows and retains a separate report. Hosted CI is unrun.
Typecheck, six-language checks and full formatting pass. The all-operation HTTP
matrix remains pending, so these results do not complete Phase2.
