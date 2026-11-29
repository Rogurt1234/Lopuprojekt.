# V3 delivery and verification

The contract was revised to v3 before implementation. The URL base remains `/api/v1`. Ten new HTTP operations provide geolocated events, cited briefings, a durable event stream, candles, heatmaps, movers, company news/profiles, comparisons and investment calculations. Existing Article responses now include `countries` and nullable `location`. No frontend files were changed.

Read [CONTRACT.md](../CONTRACT.md) for exact shapes and limits, [API_EXAMPLES.md](API_EXAMPLES.md) for curl commands for all 71 operations, and [openapi.json](openapi.json) for generated schemas. The complete real-server audit table is [verification/audit-v3.md](verification/audit-v3.md), with machine-readable results in [verification/audit-v3.json](verification/audit-v3.json). Historical v2 audit reports describe their original snapshots.

## What is implemented

- An offline, seeded gazetteer: 250 countries/territories and 665 cities, including the 500 most populated GeoNames places, capitals and Estonian towns. English/Estonian names, demonyms, aliases and inflections feed a deterministic matcher. Titles receive more weight than summaries. Fifty-three regression cases cover bilingual names, word boundaries, people, food, state/country and city collisions. Source attribution, licenses, import hashes and refresh instructions are in [prisma/data/README.md](prisma/data/README.md).
- Events reuse story clusters and require a primary location and independent outlet coverage. Growth uses persisted first observation of each distinct outlet; multiple feeds of one outlet count once. Importance combines coverage, two-hour growth, outlet-country diversity and category weight. Breaking additionally requires sufficient new outlets within an hour. Startup backfill cannot turn historical ingestion into new breaking coverage.
- Briefings supply Estonian/English narration labels, original RSS quotations, map focus, source headline differences, reporting times and available earlier events from the same country within 30 days. Every sentence and step cites existing article IDs. Quotations retain their source language; facts are neither translated speculatively nor invented. There is no LLM dependency or enabled rewriting path.
- SSE persists typed frames before fan-out, replays after `Last-Event-ID`, filters price symbols, sends a 25-second heartbeat and rejects expired/future cursors. Repeated observations are suppressed and price ticks are limited to one per second per symbol. Event/electricity publication happens on changed stored observations, not cached snapshot reads. Slow-client buffers, connection counts and retained history are bounded.
- Finnhub WebSocket subscriptions support entitled US symbols; unsupported symbols and unavailable/idle sockets use real REST polling with `live:false`. Reconnection has backoff, handshake timeout and ping/pong monitoring. Secrets are not placed in stream payloads or error logs.
- Candles store actual OHLC observations separately from legacy quote buckets, support all six ranges and aggregate calendar weeks/months without fabricating missing bars or volume. The database supplies stale real bars after cache/provider failure, including the last observed session after market-closed days when the API cache was evicted. Invalid interval/range combinations are rejected. Heatmaps and movers cover the documented curated universes; missing fundamentals remain null.
- Company news uses ticker/name aliases and financial context to reject ambiguous mentions. Comparisons normalize observed closes without interpolating calendars. EUR what-if calculations use dated ECB exchange rates, available cash dividends and consistently split-adjusted units without double-applying splits.
- Explicit mock mode covers every new endpoint, all ranges/universes, bilingual briefings, context, dividends/FX and durable replay frames. Real startup rejects fixture articles, cache entries, candles and stream messages. No real-mode integration falls back to fixtures.

## Integration fixes made during verification

REST Countries v3.1 returned a deprecation object rather than its former country array. The importer uses the verified mledoze country dataset, GeoNames and EKI vocabulary instead. Yahoo quoteSummary returned 401, so profiles use working chart metadata, Nasdaq screeners/issuer summaries, Baltic exchange tables and optional keyed Finnhub metrics. The working Baltic capitalization and share-table paths replace an obsolete 404 path.

SQLite ingestion, candle storage and related feed-status/cache/monitoring/event writes now share one writer queue. Initial market polling waits for startup jobs, preventing competing writes from breaking RSS ingestion. PostgreSQL retains concurrent writes. A regression ingests two feeds with 240 articles while storing 120 candles and monitoring data, and verifies successful persistence and fresh cache/status results. Event/company-news freshness follows current feed health rather than an old failed job after recovery. Profiles and heatmaps preserve nested provider fallback freshness and original timestamps across cache hits. Archived daily digest articles receive the new geotag fields when read. Abbreviation matching respects whether US/UK mentions occur in the title or summary.

An actual upgrade of the existing mock database exposed SQLite's interpretation of an unquoted JSON default as an empty identifier. Migration 10 repairs the default and affected rows, retains article IDs/saved links and rebuilds full-text search triggers. A regression test inserts an article through SQL without specifying the JSON field, so this path is covered independently of Prisma's application-side defaults. Mock stream seeding explicitly includes the breaking fixture instead of selecting unrelated high-scoring legacy examples.

## Validation

`npm run test:coverage` passed **215 tests on SQLite**, with one opt-in live test skipped. Service coverage passed the required 80% thresholds: statements **91.83%**, branches **82.53%**, functions **94.71%**, lines **93.73%**. Tests exercise every new JSON route, all ranges/universes, sentence citations, historical context, breaking growth, provider errors/storage fallback, real local WebSocket protocol frames, SSE replay/expiry/heartbeat/throttling, OHLC aggregation, database defaults and concurrent ingestion. `npm run lint` and `npm run build` passed. `npm audit --omit=dev` reported zero vulnerabilities. Generated OpenAPI/curl documents were regenerated with no drift.

The same **215 tests passed on a disposable PostgreSQL 17 database** with all **ten migrations** deployed and UTF-8 encoding; the opt-in live test was skipped there too. The SQLite client was restored afterward. [Machine-readable validation summary](verification/v3-validation.json).

The real-server audit passed **82/82 checks** against all **71 documented operations**. It validates response shapes with the same Zod registry used by the API, including six candle ranges, three heatmaps, both briefing languages and bounded SSE replay/reconnect. Disabled Web Push and a missing notification are explicitly labeled expected error responses, not hidden failures. All data rows with a stale flag were fresh in the final audit.

Additional HTTP checks passed **19/19 against each of the real and mock servers**, including actual SSE replay/reconnect and citation existence in each database: [real runtime evidence](verification/v3-runtime.json), [mock evidence](verification/mock-v3.json). The real database had 554 articles with geotagging processed, 250 countries, 665 cities, 2,791 stored candle rows and no fixture articles/caches/candles/stream frames at that snapshot. The mock database included all four stream message types. A populated v2-to-v3 migration check preserved article text, timestamps, saved links and FTS results with no foreign-key violations: [upgrade evidence](verification/v3-migration-upgrade.json).

## Running it

```sh
cd backend
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

Check `GET /health` for `mode:real`. Use `npm run dev:mock` explicitly for fixtures; it uses its own `mock.db`. Existing installations need migrations 9–10 for their database provider. The committed country/city data allows offline seeding. Re-import it only deliberately with `npm run db:gazetteer:import`, review the diff and attribution, seed, then restart.

## Practical limits

The current environment has no Finnhub key. Actual provider REST data and polling were verified; authenticated Finnhub WebSocket entitlement cannot be verified here. A local WebSocket server tests the real subscription/trade protocol implementation. Configure `FINNHUB_KEY` to enable provider trade streaming. Baltic daily fallback timestamps represent the published exchange session date, not an intraday trade time.

Heatmap universes are 23 Baltic, 10 US and 4 EU stocks, not exchange-wide coverage. Unknown market caps/ratios/yields stay null. Provider coverage and free-plan availability can change. The API uses cached real observations with `stale:true` or an explicit error during outages.

Geotags are heuristic; country centroids are approximate and some territory demonyms do not exist. Narration labels are bilingual while extractive quotations retain their original language. What-if is a historical calculation without fees, taxes or dividend reinvestment. Missing dividend data is disclosed rather than treated as zero.

One process owns live subscription/publication and in-process fan-out. Durable replay is shared in the database; multiple live API replicas require shared pub/sub before scaling. Docker image execution and remote CI are not claimed as tested in this workspace.
