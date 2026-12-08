# Hommik test inventory

Run `docker compose up -d db` from the repository root. `npm run setup`
generates the PostgreSQL client and configures application storage. For tests
with an existing local PostgreSQL service, set `TEST_DATABASE_URL` or
`LOCAL_POSTGRES_URL` to a loopback connection with database creation privileges.

| Tier                      | Before                                                                 | After                                          | Budget                        |
| ------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------- | ----------------------------- |
| Core, `npm test`          | Default ran every file                                                 | 294 passed, 1 nightly check skipped, 78.26 s    | 90 s                          |
| Full, `npm run test:full` | 10,461 cases per provider, 1,363.78 s SQLite and 1,459.10 s PostgreSQL | 2,700 passed, 2 skipped, 1 browser smoke passed, 550.86 s | 600 s including browser smoke |
| Slow, `npm run test:slow` | Exhaustive scenarios ran on every push                                 | Nightly only, except when explicitly requested | Recorded separately           |

The runner migrates one template database once. Each worker uses a clone for
the entire run. File boundaries truncate application tables and restart their
sequences while preserving the migration ledger. Each runner has its own
generated database names and local media directory. An isolation marker binds
the test process to the exact database URL. Nothing targets `DATABASE_URL`
from the development environment. The full tier reserves a clone for a real
browser and agent smoke test. The complete owner UI browser suite remains
available through `npm --prefix backend run test:e2e`.

Keep the existing SQLite file and its WAL together if the former instance is
still running. The application opens PostgreSQL only. Changing a connection
string does not copy an old database. For this workspace, the original dev file
contains an account, devices and observations, so it must be retained for cutover.

## Critical regression cases

This compares retained behaviors. The baseline logs do not include a comparable
line-coverage report for these modules.

| Behavior                                                     | Before                                                                      | After                                                                                                               |
| ------------------------------------------------------------ | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Final electricity price, negative spot, fees/VAT, time bands | Electricity, v5, pricing and clock fixtures                                 | Same fixture assertions, with electricity and device price integration in core                                      |
| Tallinn DST and clock                                        | Development clock and electricity window tests on two providers             | Spring and autumn DST, ISO weeks, timestamp headers and Pi drift probes on PostgreSQL                                |
| Auth, verified admin, admin mode, reset                      | Finalisation accounts, languages, reset and API tests                       | Same assertions, protected account cases in core                                                                    |
| Calendar SSRF, encryption, recurrences and privacy           | Calendar provider, ICS and household tests                                  | Retained provider tests plus recurrence, reconnect, draft encryption and wall privacy checks                         |
| Migrations, search and read recovery                         | SQLite recovery/index and PostgreSQL migration/search tests                 | All PostgreSQL migration files retained byte for byte, plus readiness, advisory locking and PostgreSQL index checks |
| Pairing and feed                                             | Device lifecycle, ordering, cache and replay tests                          | Retained lifecycle, cached-plan ownership and ordering. Added draft claims, deltas and payload budget checks.       |
| Setup tokens and remote whitelist                            | Legacy device pairing and ownership checks                                 | Phone lock/expiry, credential rotation, QR overlap, write whitelist, revocation, undo, reset confirmation and rotation |
| News clustering, categories and geotags                      | Curated exact fixtures and multi-source ranking                             | Same curated fixtures with ranking revision checks in core                                                          |

## Duplicate groups identified before changes

- The development scenario matrix registers 7,230 cases. The native and canonical matrices exercise the same scenario semantics for every matching endpoint, including unsupported combinations. Keep representative semantics in the full suite and the exhaustive matrix in the slow tier.
- The first pass of OpenAPI and canonical example tests repeats hundreds of cases against the same registry. Validate every table row in a single test per representation without dropping schema or monetary checks.
- The development policy matcher registers one case per operation plus dedicated routing examples. The operation table and the routing edge cases have different purposes and can be validated independently.
- The same 207 files ran serially on both providers. PostgreSQL will be the sole provider. Keep all provider-independent coverage and PostgreSQL migrations, search, locking and isolation checks.

## Core verification across parts

| Part | Passed | Files | Wall time |
| --- | ---: | ---: | ---: |
| 0. PostgreSQL and test tiers | 279 | 19 | 64.92 s |
| 1. Phone setup and control | 285 | 21 | 72.14 s |
| 2. Clock | 289 | 22 | 88.58 s |
| 3. Calendar | 293 | 22 | 73.04 s |
| 4. Map stop picker | 293 | 22 | 77.83 s |
| 5. Registration drafts | 295 | 23 | 84.80 s |
| 6. Display transitions | 294 | 23 | 98.68 s |
| 7. Storage and budgets | 294 | 23 | 78.26 s |

The Part 0–6 timings are the runner measurements taken before cleanup moved
inside the timer. The Part 6 measurement included concurrent verification
work. The Part 7 core run includes database cleanup and used six PostgreSQL
workers without another suite running alongside.
The structural traffic tests cover grouping, viewports and the 5,000-feature
cap. The 50,000-point, 300 ms latency benchmark runs in the nightly tier.

The final full command exited successfully. The 210 passing Vitest files took
499.65 seconds. One live electricity check and the nightly traffic benchmark
were skipped. The browser-to-agent smoke test passed in 2.0 seconds. The
550.86-second runner measurement includes database setup and cleanup. An earlier
full run found that the simulated partial speech write depended on host free
space. The test now simulates sufficient reserve for that case, and the server's
actual disk guard still applies.

## Baseline by test file

The before measurement uses the retained verbose runs of commit `3336bc9` on
the same Windows workstation. This is the last complete measured revision before
the current changes. There were 207 files and 10,461
registered tests per provider. The respective wall times were 1363.78 s
(SQLite) and 1459.1 s (PostgreSQL). Both jobs ran serial test files.
Each job deployed migrations once into an isolated database shared by its suite.
Neither job migrated or recreated its database between test cases or files.
Some readiness tests create temporary schema files or exercise a DB lock, while
integration fixtures often reseed tables per file. Pure and mocked tests run
under the same provider configuration without needing a live database query.

Per-file cells show **passed / registered · sum of test-body milliseconds**.
This sum excludes imports, hooks, migration startup and other worker overhead.
The full archived logs provide the underlying individual timings.

| File                                           |           SQLite |       PostgreSQL | Per-file migrations or DB recreation |
| ---------------------------------------------- | ---------------: | ---------------: | ------------------------------------ |
| tests/activity.test.ts                         |      11/11 · 418 |      11/11 · 788 | No                                   |
| tests/admin-worker-overlap.test.ts             |          1/1 · 6 |          1/1 · 6 | No                                   |
| tests/aggregate-applicability.test.ts          |        8/8 · 311 |        8/8 · 249 | No                                   |
| tests/aggregate-sections.test.ts               |      13/13 · 460 |      13/13 · 438 | No                                   |
| tests/api.test.ts                              |     36/36 · 1932 |     36/36 · 2174 | No                                   |
| tests/audit-development.test.ts                |      26/26 · 136 |      26/26 · 154 | No                                   |
| tests/audit-device-continuation.test.ts        |        2/2 · 106 |        2/2 · 131 | No                                   |
| tests/audit-response.test.ts                   |          3/3 · 4 |          3/3 · 4 | No                                   |
| tests/availability-aggregates.test.ts          |         2/2 · 29 |        2/2 · 193 | No                                   |
| tests/availability-basemap.test.ts             |        4/4 · 151 |        4/4 · 161 | No                                   |
| tests/availability-cache.test.ts               |       3/3 · 2980 |       3/3 · 3050 | No                                   |
| tests/availability-contract.test.ts            |       3/3 · 1296 |       3/3 · 1374 | No                                   |
| tests/availability-delivery-deadline.test.ts   |       3/3 · 1653 |       3/3 · 1795 | No                                   |
| tests/availability-environment.test.ts         |          3/3 · 6 |          3/3 · 6 | No                                   |
| tests/availability-errors.test.ts              |       12/12 · 67 |       12/12 · 66 | No                                   |
| tests/availability-job-cache.test.ts           |       5/5 · 7305 |       5/5 · 7378 | No                                   |
| tests/availability-media.test.ts               |        4/4 · 106 |        4/4 · 109 | No                                   |
| tests/availability-pairing.test.ts             |        1/1 · 138 |        1/1 · 268 | No                                   |
| tests/availability-read-budget.test.ts         |        2/2 · 231 |        2/2 · 223 | No                                   |
| tests/availability-readiness.test.ts           |         3/3 · 58 |        3/3 · 160 | No                                   |
| tests/availability-sections.test.ts            |         3/3 · 34 |         3/3 · 37 | No                                   |
| tests/availability-sqlite-disconnected.test.ts |        3/3 · 119 |          1/3 · 4 | No                                   |
| tests/availability-sqlite-lock.test.ts         |        1/1 · 266 |          0/1 · 0 | No                                   |
| tests/availability-sqlite-recovery.test.ts     |         3/3 · 96 |         2/3 · 41 | No                                   |
| tests/availability-transport.test.ts           |       3/3 · 8168 |       3/3 · 8155 | No                                   |
| tests/calendar-ics.test.ts                     |     12/12 · 3064 |     12/12 · 3047 | No                                   |
| tests/calendar-providers.test.ts               |      17/17 · 771 |      17/17 · 798 | No                                   |
| tests/canonical-input-persistence.test.ts      |        2/2 · 180 |        2/2 · 271 | No                                   |
| tests/canonical-inputs.test.ts                 |      40/40 · 222 |      40/40 · 210 | No                                   |
| tests/canonical-pages.test.ts                  |         4/4 · 64 |         4/4 · 50 | No                                   |
| tests/canonical-representation.test.ts         |   314/314 · 2564 |   314/314 · 2483 | No                                   |
| tests/capabilities.test.ts                     |      14/14 · 454 |      14/14 · 640 | No                                   |
| tests/capability-policy.test.ts                |         8/8 · 28 |         8/8 · 32 | No                                   |
| tests/catalogue-pages.test.ts                  |      21/21 · 235 |      21/21 · 224 | No                                   |
| tests/catalogue-sections.test.ts               |      17/17 · 429 |      17/17 · 425 | No                                   |
| tests/classifier-rules.test.ts                 |      10/10 · 302 |      10/10 · 312 | No                                   |
| tests/client-error-contract.test.ts            |         4/4 · 47 |         4/4 · 49 | No                                   |
| tests/client-errors.test.ts                    |     22/22 · 9650 |    22/22 · 10932 | No                                   |
| tests/data-finalisation-contract.test.ts       |      14/14 · 123 |      14/14 · 111 | No                                   |
| tests/data-labels.test.ts                      |      17/17 · 614 |      17/17 · 606 | No                                   |
| tests/delivery.test.ts                         |        4/4 · 879 |       4/4 · 1169 | No                                   |
| tests/demo-catalog.test.ts                     |        5/5 · 123 |        5/5 · 130 | No                                   |
| tests/demo-environment.test.ts                 |         5/5 · 38 |         5/5 · 36 | No                                   |
| tests/development-clock.test.ts                |     21/21 · 4440 |     21/21 · 4923 | No                                   |
| tests/development-policy-routing.test.ts       |      368/368 · 9 |      368/368 · 9 | No                                   |
| tests/development-scenario-domain.test.ts      |       9/9 · 1672 |       9/9 · 2268 | No                                   |
| tests/development-scenario-http.test.ts        |     20/20 · 4131 |     20/20 · 4440 | No                                   |
| tests/development-scenario-middleware.test.ts  |     12/12 · 3123 |     12/12 · 3148 | No                                   |
| tests/development-scenario-origin.test.ts      |          4/4 · 6 |          4/4 · 5 | No                                   |
| tests/development-scenario-startup.test.ts     |          5/5 · 5 |          5/5 · 5 | No                                   |
| tests/development-scenario-stream.test.ts      |     14/14 · 1067 |     14/14 · 1323 | No                                   |
| tests/development-scenario-views.test.ts       | 7230/7230 · 2353 | 7230/7230 · 2467 | No                                   |
| tests/device-feed-bounds.test.ts               |       7/7 · 7374 |       7/7 · 8202 | No                                   |
| tests/device-media.test.ts                     |     15/15 · 1079 |     15/15 · 1084 | No                                   |
| tests/device-simulator-http.test.ts            |     10/10 · 4170 |     10/10 · 3905 | No                                   |
| tests/device-simulator.test.ts                 |       20/20 · 65 |       20/20 · 56 | No                                   |
| tests/edge-cases.test.ts                       |        7/7 · 346 |        7/7 · 459 | No                                   |
| tests/electricity-data.test.ts                 |      14/14 · 535 |      14/14 · 866 | No                                   |
| tests/electricity.test.ts                      |         7/7 · 53 |         7/7 · 53 | No                                   |
| tests/embedded-sections.test.ts                |        6/6 · 487 |        6/6 · 401 | No                                   |
| tests/error-catalog.test.ts                    |       8/8 · 1975 |       8/8 · 1689 | No                                   |
| tests/extended-providers.test.ts               |        5/5 · 860 |       5/5 · 1113 | No                                   |
| tests/features.test.ts                         |     16/16 · 1209 |     16/16 · 1712 | No                                   |
| tests/feed-freshness.test.ts                   |        8/8 · 269 |        8/8 · 451 | No                                   |
| tests/finalisation-accounts.test.ts            |     16/16 · 2558 |     16/16 · 3123 | No                                   |
| tests/finalisation-address.test.ts             |        8/8 · 962 |       8/8 · 1121 | No                                   |
| tests/finalisation-contract.test.ts            |       1/1 · 1395 |       1/1 · 1508 | No                                   |
| tests/finalisation-languages.test.ts           |        5/5 · 524 |        5/5 · 787 | No                                   |
| tests/fixture-isolation.test.ts                |          3/3 · 7 |         3/3 · 11 | No                                   |
| tests/forecast-api.test.ts                     |      12/12 · 489 |      12/12 · 917 | No                                   |
| tests/forecast-automation.test.ts              |       9/9 · 2116 |       9/9 · 2625 | No                                   |
| tests/forecast-collection.test.ts              |         7/7 · 49 |         7/7 · 48 | No                                   |
| tests/forecast-dataset.test.ts                 |         3/3 · 29 |         3/3 · 36 | No                                   |
| tests/forecast-ingestion.test.ts               |        5/5 · 415 |        5/5 · 424 | No                                   |
| tests/forecast-merge.test.ts                   |         4/4 · 48 |        4/4 · 179 | No                                   |
| tests/forecast-refresh.test.ts                 |        4/4 · 767 |        4/4 · 808 | No                                   |
| tests/hardening.test.ts                        |     19/19 · 1250 |     19/19 · 1434 | No                                   |
| tests/history-pages.test.ts                    |      12/12 · 298 |      12/12 · 353 | No                                   |
| tests/home-refresh.test.ts                     |         1/1 · 35 |         1/1 · 43 | No                                   |
| tests/household-api.test.ts                    |     11/11 · 2219 |     11/11 · 2642 | No                                   |
| tests/household-stream.test.ts                 |        2/2 · 177 |        2/2 · 222 | No                                   |
| tests/household-unit.test.ts                   |         4/4 · 61 |         4/4 · 62 | No                                   |
| tests/http-delivery.test.ts                    |       10/10 · 28 |       10/10 · 31 | No                                   |
| tests/http-snapshot-security.test.ts           |        2/2 · 610 |        2/2 · 786 | No                                   |
| tests/i18n-bundle.test.ts                      |      11/11 · 558 |      11/11 · 549 | No                                   |
| tests/image-contract.test.ts                   |       10/10 · 83 |       10/10 · 77 | No                                   |
| tests/image-public.test.ts                     |        3/3 · 219 |        3/3 · 306 | No                                   |
| tests/image-renderer.test.ts                   |      21/21 · 207 |      21/21 · 198 | No                                   |
| tests/image-storage.test.ts                    |         4/4 · 43 |        4/4 · 185 | No                                   |
| tests/images.test.ts                           |      14/14 · 782 |     14/14 · 1075 | No                                   |
| tests/index-heatmap-contract.test.ts           |         6/6 · 65 |         6/6 · 57 | No                                   |
| tests/index-heatmaps.test.ts                   |      11/11 · 207 |      11/11 · 178 | No                                   |
| tests/index-workbook.test.ts                   |        8/8 · 283 |        8/8 · 246 | No                                   |
| tests/job-failure-code.test.ts                 |         2/2 · 33 |         2/2 · 67 | No                                   |
| tests/job-recovery.test.ts                     |        6/6 · 142 |        6/6 · 221 | No                                   |
| tests/leader.test.ts                           |        3/3 · 169 |        3/3 · 236 | No                                   |
| tests/live-electricity.test.ts                 |          0/1 · 0 |          0/1 · 0 | No                                   |
| tests/markets.test.ts                          |        2/2 · 123 |        2/2 · 272 | No                                   |
| tests/narration-cleanup-race.test.ts           |       4/4 · 2437 |       4/4 · 2618 | No                                   |
| tests/news-audit.test.ts                       |     14/14 · 1756 |     14/14 · 2154 | No                                   |
| tests/news-ranking-revision.test.ts            |         3/3 · 72 |        3/3 · 136 | No                                   |
| tests/openapi.test.ts                          |   311/311 · 5139 |   311/311 · 4870 | No                                   |
| tests/operations.test.ts                       |       5/5 · 2624 |       5/5 · 2790 | No                                   |
| tests/outbound-deadline.test.ts                |          3/3 · 9 |         3/3 · 14 | No                                   |
| tests/phase0.test.ts                           |        8/8 · 588 |        8/8 · 643 | No                                   |
| tests/presentation-locale.test.ts              |     11/11 · 1675 |     11/11 · 1716 | No                                   |
| tests/presentation-timezone.test.ts            |     17/17 · 1614 |     17/17 · 1695 | No                                   |
| tests/preview-sections.test.ts                 |        8/8 · 174 |        8/8 · 158 | No                                   |
| tests/providers.test.ts                        |        7/7 · 755 |        7/7 · 808 | No                                   |
| tests/ranking-evaluation-real.test.ts          |         4/4 · 40 |         4/4 · 41 | No                                   |
| tests/ranking-evaluation.test.ts               |      11/11 · 187 |      11/11 · 166 | No                                   |
| tests/read-snapshots.test.ts                   |          3/3 · 3 |          3/3 · 3 | No                                   |
| tests/reset-accounts.test.ts                   |        1/1 · 224 |        1/1 · 653 | No                                   |
| tests/route-inventory.test.ts                  |         5/5 · 11 |         5/5 · 18 | No                                   |
| tests/routing-case.test.ts                     |       6/6 · 2862 |       6/6 · 2904 | No                                   |
| tests/rss.test.ts                              |        6/6 · 314 |        6/6 · 374 | No                                   |
| tests/screen-contract.test.ts                  |        6/6 · 222 |        6/6 · 190 | No                                   |
| tests/screen.test.ts                           |     10/10 · 1557 |     10/10 · 1719 | No                                   |
| tests/search-results.test.ts                   |     12/12 · 1432 |     12/12 · 1750 | No                                   |
| tests/served-utf8.test.ts                      |       2/2 · 7017 |       2/2 · 7236 | No                                   |
| tests/settings-definition.test.ts              |       6/6 · 1426 |       6/6 · 1310 | No                                   |
| tests/settings-schema-contract.test.ts         |     100/100 · 42 |     100/100 · 37 | No                                   |
| tests/settings-schema-http.test.ts             |       9/9 · 3617 |       9/9 · 3642 | No                                   |
| tests/signals-data.test.ts                     |        7/7 · 160 |        7/7 · 177 | No                                   |
| tests/smart-home-api.test.ts                   |     13/13 · 1655 |     13/13 · 2123 | No                                   |
| tests/smart-home-energy.test.ts                |         4/4 · 76 |        4/4 · 100 | No                                   |
| tests/smart-home-provider.test.ts              |       7/7 · 2377 |       7/7 · 2430 | No                                   |
| tests/smart-home-unit.test.ts                  |      14/14 · 196 |      14/14 · 175 | No                                   |
| tests/soak-runner.test.ts                      |       5/5 · 1014 |       5/5 · 1070 | No                                   |
| tests/sqlite-read-concurrency.test.ts          |         1/1 · 38 |          0/1 · 0 | No                                   |
| tests/story-projection-indexes.test.ts         |         1/1 · 14 |         1/1 · 60 | No                                   |
| tests/story-projection-race.test.ts            |        2/2 · 308 |        2/2 · 656 | No                                   |
| tests/story-projection-reads.test.ts           |      13/13 · 467 |     13/13 · 1165 | No                                   |
| tests/stream-order.test.ts                     |       2/3 · 1302 |       3/3 · 1625 | No                                   |
| tests/stream-session-cohort.test.ts            |       1/1 · 2102 |       1/1 · 2105 | No                                   |
| tests/transport-contract.test.ts               |       24/24 · 85 |       24/24 · 68 | No                                   |
| tests/transport-finalisation.test.ts           |      24/24 · 365 |      24/24 · 488 | No                                   |
| tests/transport-route-catalog.test.ts          |         2/2 · 56 |        1/2 · 103 | No                                   |
| tests/transport-source-boundaries.test.ts      |       2/2 · 1804 |       2/2 · 1516 | No                                   |
| tests/transport-stop-search.test.ts            |         4/4 · 13 |         4/4 · 18 | No                                   |
| tests/v10-breaking.test.ts                     |        3/3 · 345 |        3/3 · 381 | No                                   |
| tests/v10-cached-articles.test.ts              |          2/2 · 7 |          2/2 · 6 | No                                   |
| tests/v10-categories.test.ts                   |      73/73 · 532 |      73/73 · 605 | No                                   |
| tests/v10-clustering.test.ts                   |        5/5 · 311 |        5/5 · 459 | No                                   |
| tests/v10-company-news.test.ts                 |       20/20 · 37 |       20/20 · 40 | No                                   |
| tests/v10-countries.test.ts                    |        6/6 · 207 |        6/6 · 380 | No                                   |
| tests/v10-daily.test.ts                        |      11/11 · 548 |      11/11 · 572 | No                                   |
| tests/v10-dates.test.ts                        |      22/22 · 373 |      22/22 · 340 | No                                   |
| tests/v10-device.test.ts                       |       7/7 · 1075 |       7/7 · 1340 | No                                   |
| tests/v10-digest.test.ts                       |        5/5 · 869 |       5/5 · 1154 | No                                   |
| tests/v10-geotags.test.ts                      |        47/47 · 8 |       47/47 · 12 | No                                   |
| tests/v10-layers.test.ts                       |        4/4 · 764 |        4/4 · 816 | No                                   |
| tests/v10-market-policy.test.ts                |        8/8 · 285 |        8/8 · 405 | No                                   |
| tests/v10-mute-suggestions.test.ts             |         3/3 · 20 |         3/3 · 23 | No                                   |
| tests/v10-news-performance.test.ts             |        3/3 · 808 |        3/3 · 775 | No                                   |
| tests/v10-notifications.test.ts                |        7/7 · 538 |        7/7 · 531 | No                                   |
| tests/v10-places.test.ts                       |        2/2 · 160 |        2/2 · 212 | No                                   |
| tests/v10-pricing.test.ts                      |       5/5 · 2150 |       5/5 · 2841 | No                                   |
| tests/v10-privacy.test.ts                      |        6/6 · 607 |       6/6 · 1099 | No                                   |
| tests/v10-russian.test.ts                      |      40/40 · 209 |      40/40 · 215 | No                                   |
| tests/v10-samples.test.ts                      |        4/4 · 198 |        4/4 · 402 | No                                   |
| tests/v10-search.test.ts                       |        7/7 · 800 |       7/7 · 1114 | No                                   |
| tests/v10-sectors.test.ts                      |        2/2 · 160 |        2/2 · 316 | No                                   |
| tests/v10-signals.test.ts                      |          1/1 · 9 |          1/1 · 8 | No                                   |
| tests/v11-admin.test.ts                        |     14/14 · 2214 |     14/14 · 2948 | No                                   |
| tests/v11-contract.test.ts                     |       33/33 · 54 |       33/33 · 30 | No                                   |
| tests/v11-jobs.test.ts                         |         4/4 · 77 |         4/4 · 73 | No                                   |
| tests/v11-stream.test.ts                       |        1/1 · 177 |        1/1 · 310 | No                                   |
| tests/v12-flags.test.ts                        |      15/15 · 257 |      15/15 · 646 | No                                   |
| tests/v12-live.test.ts                         |      1/1 · 10052 |      1/1 · 10052 | No                                   |
| tests/v12-rules.test.ts                        |       15/15 · 18 |       15/15 · 17 | No                                   |
| tests/v12-stream.test.ts                       |         1/1 · 82 |        1/1 · 139 | No                                   |
| tests/v13-quality-api.test.ts                  |      11/11 · 655 |      11/11 · 787 | No                                   |
| tests/v13-quality-unit.test.ts                 |      27/27 · 359 |      27/27 · 336 | No                                   |
| tests/v14-feedback.test.ts                     |     19/19 · 2171 |     19/19 · 2723 | No                                   |
| tests/v15-analytics-api.test.ts                |     15/15 · 1240 |     15/15 · 1791 | No                                   |
| tests/v15-analytics-unit.test.ts               |       10/10 · 44 |       10/10 · 39 | No                                   |
| tests/v16-email-api.test.ts                    |     12/12 · 1926 |     12/12 · 2818 | No                                   |
| tests/v16-email-unit.test.ts                   |       16/16 · 42 |       16/16 · 41 | No                                   |
| tests/v17-push-api.test.ts                     |     14/14 · 1625 |     14/14 · 2233 | No                                   |
| tests/v17-push-provider.test.ts                |         7/7 · 74 |         7/7 · 83 | No                                   |
| tests/v17-push-unit.test.ts                    |       24/24 · 15 |       24/24 · 15 | No                                   |
| tests/v18-experiments-api.test.ts              |      15/15 · 886 |     15/15 · 1277 | No                                   |
| tests/v18-experiments-unit.test.ts             |      26/26 · 968 |      26/26 · 968 | No                                   |
| tests/v19-releases.test.ts                     |      19/19 · 433 |      19/19 · 833 | No                                   |
| tests/v20-translations.test.ts                 |     22/22 · 1481 |     22/22 · 1820 | No                                   |
| tests/v21-narration.test.ts                    |     22/22 · 2260 |     22/22 · 2779 | No                                   |
| tests/v21-storage.test.ts                      |         3/3 · 21 |         3/3 · 19 | No                                   |
| tests/v21-wav.test.ts                          |        14/14 · 7 |       14/14 · 14 | No                                   |
| tests/v22-coverage.test.ts                     |      14/14 · 768 |      14/14 · 835 | No                                   |
| tests/v22-grouping.test.ts                     |       23/23 · 39 |       23/23 · 34 | No                                   |
| tests/v23-extraction.test.ts                   |       35/35 · 47 |       35/35 · 40 | No                                   |
| tests/v23-summary.test.ts                      |     29/29 · 2119 |     29/29 · 2464 | No                                   |
| tests/v24-cache-origin.test.ts                 |         2/2 · 31 |         2/2 · 79 | No                                   |
| tests/v24-official.test.ts                     |      17/17 · 951 |     17/17 · 1321 | No                                   |
| tests/v25-classifiers.test.ts                  |     16/16 · 3232 |     16/16 · 3304 | No                                   |
| tests/v3-api.test.ts                           |      19/19 · 830 |     19/19 · 1164 | No                                   |
| tests/v3-providers.test.ts                     |     16/16 · 2758 |     16/16 · 2617 | No                                   |
| tests/v3-stream.test.ts                        |        5/5 · 211 |        5/5 · 301 | No                                   |
| tests/v3-units.test.ts                         |       59/59 · 32 |       59/59 · 30 | No                                   |
| tests/v4-alerts.test.ts                        |        6/6 · 542 |        6/6 · 950 | No                                   |
| tests/v4-api.test.ts                           |      43/43 · 913 |     43/43 · 1428 | No                                   |
| tests/v4-providers.test.ts                     |     20/20 · 2024 |     20/20 · 2126 | No                                   |
| tests/v4-stream-ais.test.ts                    |       7/7 · 1475 |       7/7 · 1766 | No                                   |
| tests/v4-units.test.ts                         |       26/26 · 47 |       26/26 · 46 | No                                   |
| tests/v5-v7.test.ts                            |     28/28 · 5765 |     28/28 · 6592 | No                                   |
| tests/view-pages.test.ts                       |      10/10 · 353 |      10/10 · 286 | No                                   |

## Twenty slowest PostgreSQL test bodies before the changes

| File                                          | Test                                                                                                            |    ms |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ----: |
| tests/v12-live.test.ts                        | keeps global providers disconnected while disabled, reconnects when enabled and closes them after a kill switch | 10052 |
| tests/served-utf8.test.ts                     | scans all tracked and new backend seed/served JSON values and TypeScript string literals for double encoding    |  7236 |
| tests/device-feed-bounds.test.ts              | returns remaining real-data-shaped scenes when a weather provider never resolves                                |  3501 |
| tests/settings-schema-http.test.ts            | validates cursors before simulated views and exercises all declared states                                      |  3152 |
| tests/development-scenario-http.test.ts       | delays an actual HTTP read for three seconds within its extended budget                                         |  3025 |
| tests/development-scenario-middleware.test.ts | delays an eligible read for three seconds while retaining its application budget                                |  3009 |
| tests/availability-transport.test.ts          | includes a hanging cookie lookup in the same transport request budget                                           |  2733 |
| tests/availability-transport.test.ts          | bounds a hung airport dependency below three seconds                                                            |  2711 |
| tests/availability-transport.test.ts          | bounds a hung status dependency below three seconds                                                             |  2711 |
| tests/development-clock.test.ts               | separates clocked and ordinary display plans while keeping owner leases real                                    |  2679 |
| tests/device-simulator-http.test.ts           | registers/pairs three persistent displays, sends real heartbeats/feeds/events, and reuses them after restart    |  2581 |
| tests/availability-job-cache.test.ts          | keeps a monitored refresh running after a reader returns its persisted stale observation                        |  2471 |
| tests/availability-job-cache.test.ts          | lets a later worker join a slow refresh without a false failure cooldown                                        |  2456 |
| tests/openapi.test.ts                         | resolves every generated OpenAPI reference, including portable privacy records                                  |  2438 |
| tests/availability-job-cache.test.ts          | keeps the short HTTP wait when a worker started the shared refresh first                                        |  2428 |
| tests/availability-cache.test.ts              | returns persisted stale data within three seconds even if refresh never completes                               |  2411 |
| tests/v5-v7.test.ts                           | builds a stable ready-to-render feed, learns idempotently and suppresses shown clusters for six hours           |  2154 |
| tests/smart-home-provider.test.ts             | does not claim a successful service when HA only acknowledges it                                                |  2109 |
| tests/stream-session-cohort.test.ts           | keeps new sessions outside an in-flight cohort and still closes a revoked session                               |  2105 |
| tests/v10-pricing.test.ts                     | prioritizes account settings and uses the same slot values in owner device scenes and alerts                    |  2092 |
