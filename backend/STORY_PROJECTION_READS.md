# Stored news projection availability

Stories, digest construction and events could exceed the7.9s request deadline while rebuilding story projections. The [failed strict real audit](verification/audit-frontend-ready-proxy-real.md) reproduced three503 rows and then stopped during event-id extraction. Reads now use stored projections; startup and jobs retain the shared writer lease. The audit preserves failed rows and continues after an unsuccessful events list.

A separate query-plan probe identified unindexed correlated Article scans. Provenance checks also depend on these joins, so qualification required the additive42nd migration on SQLite and PostgreSQL. It creates indexes on storyId/origin/publishedAt/id and origin/fetchedAt, without resetting data. A consistent1,283,764,224-byte online backup was retained privately before applying it; SHA-2563d7c71ca0d1d7238b5ef21a46f9e48216fb220cc72aa2edb99f05f15d7078652. No backup contents were committed.

| Same real query                | Before indexes | After indexes | Rows |
| ------------------------------ | -------------: | ------------: | ---: |
| Stories with article relations |        4,828ms |          93ms |  129 |
| Event list                     |        1,892ms |           8ms |  100 |
| Single event                   |           62ms |           3ms |    1 |

The before plan scans Article in correlated subqueries; the after plan uses the new covering index. [Before](verification/frontend-ready-projection-plan-before-indexes.json), [after](verification/frontend-ready-projection-plan-after-indexes.json). A20s CPU profile was19.6s idle, with34.5ms maximum event-loop delay: [profile summary](verification/frontend-ready-projection-cpu.json). These measurements establish the observed query bottleneck, not the cause of the historical disconnected engine or the owner of the earlier transient SQLite lock.

Event pages now hydrate article references in one query, preserve publication/id ordering and saved flags for the requesting user, and recheck visibility before returning. Freshness uses grouped feed queries rather than requesting the full per-source administration report. Real-only and mixed-provenance guards also protect cached map/digest references. Real handlers import no fixture response.

Origin-separated completion/attempt markers preserve the last completed timestamp and report stale when a producer is unfinished or failed, its lease remains, input is newer, the completion is missing/invalid/overdue, or feed health is stale. An initial empty projection remains an empty stale list. Explicit mock assembly publishes its completed stored fixtures without reclustering the dedicated coverage/summary examples.

| Qualification                                           | Result                                                   |
| ------------------------------------------------------- | -------------------------------------------------------- |
| SQLite stored reads/index/API checks                    | 40 passed /4 files                                       |
| SQLite grouped freshness/stored reads/index checks      | 22 passed /3 files; overlaps14 checks above              |
| PostgreSQL corresponding checks                         | 94 passed /7 files                                       |
| Types, build, format, generated SDK drift               | Passed                                                   |
| OpenAPI                                                 | 323 operations,21 events, examples/coverage valid        |
| Localization                                            | 242 HTTP codes,525 keys in each of6 catalogues           |
| Strict real audit                                       | 383/383 across323 operations; no HTTP500/schema failures |
| Complete SQLite/PostgreSQL gates on this implementation | Pending                                                  |

[Complete real audit table](verification/audit-frontend-ready-projection-real.md). The earlier full SQLite run failed a30s country-fixture setup; its other2,243 tests passed. Timed isolated setup took3.3s for reference data and18.9s for fixtures, including10.8s for v3 fixtures. Concurrent checks also exceeded the30s v3 setup budget. Only these two heavy beforeAll hooks now allow60s; HTTP deadlines and individual test timeouts are unchanged. The full suites must pass again before Phase1 is complete.

A subsequent full run found that the generic stale-provider persistence guard also suppressed the derived news map view. The news layer now maps valid stored observations while retaining their stale state, original update timestamps and source URLs; it does not record an upstream success. Other providers retain their persistence rule. The map-provider fixture now explicitly contains both outlet references, and the provenance test permits unrelated real events while checking that its untrusted ids are absent. Focused SQLite43/4 and PostgreSQL43/4 passed; both full gates were stopped and must restart on this follow-up. The clean real warm-up collected1,110 actual articles/42 events and zero fixture articles. Browser E2E5 passed on2a2544f, before the one-line layer follow-up.

Ten sequential warm anonymous reads per endpoint all returned200: median135.88ms/p95205.13ms for stories and187.57ms/222.31ms for events. [Measurements](verification/frontend-ready-projection-grouped-feed-benchmark.json). This is a local microbenchmark, not a concurrent load qualification or a claim that the earlier150ms target is met.

The temporary five-minute ORM timing observer restored its methods and stopped at19:29:20UTC on4December2026. Its watcher environment override restored after20s, the profiler/debug listeners closed, and the current API runs in a later uninstrumented process. Diagnostics recorded operation names/times and code locations, without SQL parameters, user text or credentials. No frontend source, OTA, physical device, real notification recipient or external account was changed.
