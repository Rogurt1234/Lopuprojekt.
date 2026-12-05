# Final-suite maintenance

Final PostgreSQL passes 9,845 tests with 4 expected skips in 1,291.32s on frozen 1208133. The four skips are the opt-in live test and three SQLite-only checks.
The subsequent setup-only changes pass41/41 on PostgreSQL plus TypeScript.
Clean SQLite now passes 9,847 tests with 2 expected skips in 1341.73s; the final gate is complete.

A genuinely clean checkout also exposed two narration tests that assumed the
ignored `.verification-tools` parent existed. Both now create it explicitly;
the existing cleanup-race test already did so. The cold ENOENT failure is
retained, and both corrected files pass25/25 from that fresh checkout.

The clean features suite then exceeded its old30s full-fixture hook and passes
16/16 with60s (38.74s of setup/test work). All27 remaining callbacks that load
the complete fixture dataset now use the same explicit60s setup allowance.
Global30s hooks, individual20s tests and response/performance assertions are
unchanged. Structural comparison against1208133 proves all 29 edited test files
differ only in those allowances/two mkdir calls, and main/clean hashes match.
The clean complete run uses exactly these files. Evidence includes
frontend-final-test-setup-equivalence-main.json, its clean counterpart and
frontend-final-test-source-match.json under verification.

The first final PostgreSQL run failed8 tests: an outdated246-versus242 error
count,25-versus20 native-page count, a canonical catalogue example missing295
new keys, a startup DB stub lacking ImageAsset/ClientError, and an audit stub
that returned a device registration without storing the device now read by the
audit. These are corrected; the startup guard now has explicit image/error
fixture rejection cases. The audit test persists and removes only its own
display, retaining its original failed/empty-feed assertions.

The first SQLite run additionally hit30s fixture-hook limits and one breaking
SSE assertion. An isolated cold fixture test passed in37.71s; subsequent staged
measurements show seed3.58s plus fixtures16.40s, with V3 fixture charts the largest
stage10.96s. Two heavy setup hooks now allow60s, matching other full-fixture
suites; individual tests and global hooks remain unchanged. The first run remains
unqualified. The completed first log established the breaking failure: the test
reader stopped at the SSE event header before its larger JSON body ended, then
parsed a truncated string. It now tests predicates only against complete frames
and decodes UTF-8 across chunks. A regression splits JSON and an accented
character between chunks. Server and SDK streaming code are unchanged.
SQLite28/28 and PostgreSQL28/28 pass. Second full-suite attempts were deliberately
stopped unqualified before restarting on this correction. First SQLite ended
with 2 failed tests and25 hook skips, in addition to2 expected skips; none are
accepted as a passing gate.

| Focused gate       | Result                                                       |
| ------------------ | ------------------------------------------------------------ |
| SQLite             | 352/352, 8 files,112.98s                                     |
| PostgreSQL         | 352/352, 8 files,102.97s                                     |
| TypeScript         | pass                                                         |
| OpenAPI continuity | Only examples changed; all non-example JSON hashes identical |
| SDK regeneration   | 338 operations/hooks including1 stream                       |

Evidence: verification/frontend-final-regression-sqlite-third.log,
frontend-final-regression-postgres-second.log, frontend-final-typecheck-first.log,
frontend-final-schema-continuity.json and frontend-final-sdk-generate.log.
First and intermediate failures are retained under the frontend-final prefix.
The temporary profiling test was removed; its timing reports remain.

The example correction does not change any request/response schema or serving
handler. The API36 HTTP matrix is running on its imported original source;
its schemas are structurally identical. Complete fresh suites and final real/demo
audits remain required before the final readiness claim.
