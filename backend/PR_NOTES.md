# Hommik v2 phase notes

## Phase 0

- Electricity remains EUR/MWh internally and now supplies explicit cents/kWh and configured VAT-inclusive cents/kWh. The VAT default is 0.24. Quarter-hour values and complete hourly averages are separate arrays. Tallinn day boundaries cover both DST transitions, and negative prices remain negative.
- Historical comparison: Elering dashboard CSV export for **27 November 2026**, local midnight `2026-11-26T22:00:00Z`, contains 96 quarter-hour rows. I inspected the first four CSV rows: 00:00 **208.22**, 00:15 **188.09**, 00:30 **176.93**, 00:45 **167.90 EUR/MWh**. Their first hourly mean is **185.285 EUR/MWh**, or **22.97534 cents/kWh including 24% VAT**. The complete-day mean is **208.725625 EUR/MWh**. All 96 JSON observations were compared to the dashboard's independently fetched CSV export. These checks use the dashboard export, rather than claiming a graphical chart was visually reviewed. `npm run test:live` re-fetches this historical day; deterministic tests use the committed checked observations.
- URL normalization covers protocol, mobile/AMP variants, tracking parameters, trailing slash and fragment variants. A unique normalized URL column enforces deduplication; source/title and near-title checks preserve distinct outlets for later clustering. Existing saved records survive URL merges during reference seeding.
- Pagination uses a strict descending `(publishedAt,id)` predicate; a regression pages through 200 timestamp-tied articles without repeated IDs.
- Verified additional feeds: Guardian World, Al Jazeera, DW, France 24 EN, NPR World, Ars Technica, The Verge, BBC Business. Regions and categories come from source metadata and classification. Original sources remain.
- Market catalog includes all verified Tallinn main-list names plus Riga/Vilnius, US/EU equities, ETFs/indexes, BTC/ETH/SOL, gold and Brent futures. The verified current symbols are **DGR1R**, **ROE1L**, and **EFT1T**; obsolete/example spellings are not supplied with fabricated prices. Search is database-backed. History stores real OHLC observations and returns stored data if a provider fails.
- Yahoo chart endpoints and CoinGecko were verified directly before use. Yahoo is the independent fallback when a keyed provider or Nasdaq table fails. Yahoo is an undocumented public endpoint and may require replacement later; cached history is retained.
- Prisma generation uses a schema/provider-specific output directory and a small client forwarding module. This avoids replacing a locked Windows engine DLL while the frontend's development backend is running. Application imports remain `@prisma/client`.

Verification reports: `verification/upstreams-v2.json`, `verification/baltic-symbols.json`, and `tests/fixtures/electricity-2026-11-27.json`.

## Phase 1

- Added persisted story clusters using TF-IDF/cosine and trending article keywords; different outlets are preserved. SQLite FTS5 and PostgreSQL generated tsvector/GIN search use one repository interface and parameterized queries. Estonian characters are preserved; dates are Tallinn calendar dates.
- Added appliance presets, constant-load cost comparisons, duration-weighted statistics and coverage, threshold alerts and a deduplicated notification inbox. Push uses opt-in subscriptions and configured VAPID; email is optional SMTP and opt-in. Both stay off by default, retain stored results on delivery failure and never run external delivery in mock mode.
- Added holdings CRUD, EUR valuation/allocation and profit/loss using ECB rates. Digest portfolio change is daily quote movement converted to EUR, rather than all-time investment profit.
- Added daily currency history/conversion, PM2.5/PM10/pollen/AQI/UV, sun/day length and Environment Agency warnings. Unprovided warning severity is explicitly `unspecified`; warnings retain their area in the title rather than pretending to be city-specific.
- GTFS `thoreb_id` maps stop identifiers to the verified SIRI departure feed. Predictions retain scheduled and expected times and identify actual differences. Dates use Tallinn wall-clock arithmetic across midnight and DST.
- Public holidays follow [the Estonian Public Holidays and Days of National Importance Act](https://www.riigiteataja.ee/et/akt/120122022005), including Good Friday, Easter and Pentecost. Added favourite stops, persisted daily digests, reading history, recommendations and immediate history deletion on opt-out.
- All new routes use the same isolated mock fixture/persistence infrastructure. The full deterministic suite currently covers 81 cases, including every new route and account isolation.

## Phase 2

- Generated OpenAPI 3.1 and all endpoint curl examples from shared Zod definitions; the same definitions validate runtime request and successful response shapes. Added Swagger UI, generated-document drift checks, and schema validation in tests.
- Added database/upstream health, last successful job time, a persistent JobRun table, admin-only job inspection, configurable IP/user limits, pre-validation authentication limits, request-size limits and structured request logs.
- Added an explicit, guarded demo seed with two demo users, holdings, alerts, saved articles and 30 days of electricity/currency data. A fixture marker prevents accidentally starting a demo database as live. Demo data never appears as an upstream fallback in live mode.
- Added a non-root Docker image, PostgreSQL Compose service and healthchecks, plus GitHub Actions lint/typecheck/coverage/build. The Docker CLI/daemon is unavailable here, so container execution is not claimed. YAML is parsed by tests and PostgreSQL itself is tested independently.
- PostgreSQL's minimal C locale exposed a Unicode full-text search difference. A follow-up generated-vector migration explicitly folds Estonian uppercase letters, and query input uses Unicode normalization. Full integration tests pass on UTF-8 PostgreSQL 17, including Õ/Š/Ž search.
- Final edge tests cover concurrent alert deduplication, missing FX, delisted holdings, incomplete electricity intervals, and malformed/expired transport predictions. Explicit times after 24:00 are rolled forward once, and ambiguous autumn times choose the nearest valid departure instant. Coverage thresholds enforce at least 80% across service lines, statements, functions and branches.
- Corrected Yahoo daily change to use the previous trading close rather than the beginning of a multi-day chart, and persist observed quote buckets so unsupported historical endpoints can still accumulate real history.
- The initial phase commits are `c239676` (Phase 0) and `7acfe41` (Phase 1); Phase 2 is recorded as the final engineering commit. The frontend working tree is excluded from these commits.
