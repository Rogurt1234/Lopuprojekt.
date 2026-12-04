# Ranking evaluation

Ranked snapshots use a matching-origin shared revision advanced inside ingestion, clustering and curation transactions. Including it in the fingerprint preserves immediate cursor invalidation without a bulk update of every snapshot, which deadlocked concurrent PostgreSQL feeds. Existing CURSOR_EXPIRED handling refreshes the first page; latest pagination and ranking weights are unchanged. Offline evaluation remains separate from this serving fix. See [race investigation](backend/PHASE2_RACE_NOTES.md).

Phase2.6. Offline protocol and exact fixtures were specified first (adafd1d); HTTP API remains v24 with no new endpoint. No engagement gain is established. Last week's real news aggregate data (2026-11-27–2026-12-03, Europe/Tallinn dates) is unavailable: NO_CONSENTED_AGGREGATES. No historical ordered candidate/exposure slates exist, so article CTR, QR scan rate and skip rate cannot be reconstructed. Zero observed data is not zero engagement. Existing private recommendation logs are not repurposed.

The accepted tuning shares diversity limits across canonical publisher editions. ERR et/en/ru, Postimees editions, Delfi editions and BBC sections each share max3/top20 and max2 consecutive, instead of each feed receiving its own allowance. Category/topic max2/top10, one stored story/URL, near-duplicate suppression and show-less filters remain. A narrow pool may legitimately return fewer items. Score weights are deliberately unchanged: distinct-outlet count squared × 2^(-ageHours/6), with the existing0.08 promotional,0.25 old-re-emission and0.1 implausible-future-date factors. No relevance, political, credibility or independence score is assigned to a source. The offline source-cap-1 baseline is explicit; production defaults to outlet-cap-2. Policy is included in cache fingerprints; old cursor snapshots restart through the existing cursor error flow.

Run from backend:

```sh
npm run ranking:evaluate -- --input=tests/fixtures/ranking-evaluation.json --allow-fixtures --out=verification/ranking-fixture.json
npm run ranking:evaluate -- --real --out=verification/ranking-real.json
```

Input/output use strict version1 Zod schemas in src/services/ranking-evaluation/schema.ts and the written CONTRACT.md protocol. Input is capped at16MiB/100cases/5000candidates per case/100000total; report output is aggregate only. No user/device/session ids or unknown fields are accepted. The real command uses only a bounded current public visible real-news snapshot and pre-existing opt-in daily news aggregates; no provider call, actor query, raw event, DB write, telemetry enablement or deployment occurs. Its snapshot is current-data diagnostics, not a reconstruction of last week's ranking.

Candidates must have firstSeenAt and publishedAt at/before each decision; future re-emission markers are removed. Labels and outcomes never enter ranking. A supplied historical manifest must itself reflect candidate membership, source text and story ids known at that time; current DB clustering cannot reconstruct them. Each supplied outcome requires a known logged slate, completed observation window and time within24hours after the decision. Retries deduplicate article+kind. Rates use only exact ordered full-slate matches; reordered or partially overlapping slates have no valid denominator. Matched-slate rates are observational and selection-biased, not causal estimates. No inverse-propensity or randomized-improvement claim is made. Aggregate taps are not article clicks.

The self-authored seven-case fixture covers language-edition floods, duplicated stories/topic floods, source/category/keyword suppression, two future observations, exact-slate event retry handling, an empty pool and a single-outlet pool. Graded labels rotate0–3 independently of publisher, only to exercise NDCG; they are synthetic article labels, not editorial judgments. The first draft had source-correlated fixture labels; that draft report is preserved as ranking-fixture-first and is superseded. These deliberately difficult fixtures are regression evidence, not a representative sample of users or news.

Fixture results (equal-case means; null metrics excluded from that metric's mean):

| Policy       | Mean selected | Outlet diversity top10 | Max one outlet top20 | Max topic top10 | Mean top10 age (hours) | NDCG10 | CTR / QR / skip rate     |
| ------------ | ------------: | ---------------------: | -------------------: | --------------: | ---------------------: | -----: | ------------------------ |
| newest-first |        13.286 |                  0.417 |                7.429 |           2.714 |                  0.229 |  0.294 | synthetic mechanics only |
| source-cap-1 |        12.857 |                  0.385 |                6.000 |           1.571 |                  0.270 |  0.284 | synthetic mechanics only |
| outlet-cap-2 |        11.857 |                  0.750 |                2.143 |           1.429 |                  0.396 |  0.224 | synthetic mechanics only |

2 future observations were excluded. The higher-diversity policy can select fewer items and slightly older news; both costs are disclosed. NDCG is based on arbitrary held-out synthetic labels and is not an optimisation target or proof of real relevance. The one logged one-item fixture has a synthetic click and QR scan; its100% rates test deduplication/denominators only. Other cases without exposure logs do not count as zero conversions.

Current real snapshot (2026-12-04T09:20:03.168Z), all policies evaluated on the same captured rows:

| Policy       | Mean selected | Outlet diversity top10 | Max one outlet top20 | Max topic top10 | Mean top10 age (hours) |      NDCG10 | CTR / QR / skip rate |
| ------------ | ------------: | ---------------------: | -------------------: | --------------: | ---------------------: | ----------: | -------------------- |
| newest-first |        20.000 |                  0.600 |                7.000 |           6.000 |                  0.191 | unavailable | unavailable          |
| source-cap-1 |        20.000 |                  0.600 |                5.000 |           2.000 |                  1.811 | unavailable | unavailable          |
| outlet-cap-2 |        20.000 |                  0.600 |                3.000 |           2.000 |                  1.811 | unavailable | unavailable          |

The measured real benefit is a hard publisher-cap correction, not a measured click/QR/skip gain. Relevance labels are absent, so real NDCG is unavailable. Metrics: outlet diversity=distinct canonical outlets/selected top10; topic and canonical-outlet maxima count represented items; freshness uses publication age; duplicateStories counts repeated non-null stored story ids. It does not certify semantic event identity. Existing broad upstream story clusters can still mix developments; rss-mmr-2 summaries require direct headline cohesion and fail closed, but this harness does not claim to solve or semantically validate all clustering. Existing clustering/alias regressions remain required.

To measure real counterfactual engagement later, first design a consented, bounded, privacy-reviewed historical-candidate/exposure protocol and version its contract. Do not silently add article-level tracking or infer it from aggregate analytics. No frontend or device code is changed by this item. Full Phase2 acceptance follows the classifier-loop item.

Accepted implementation checks: SQLite103 tests/12 files; PostgreSQL102 passed/1 SQLite-only skip across12 files, combining ranking regressions and the recovery follow-up. Typecheck/build/format passed. Frozen real API audit379/379 across320 operations passed; [full table](backend/verification/audit-phase2-ranking.md), [checks](backend/verification/ranking-checks.json). Initial runtime failure and the bounded probe/worker/client recovery are documented separately in [SQLITE_RECOVERY_NOTES.md](backend/SQLITE_RECOVERY_NOTES.md), with failed evidence preserved. All162 frontend files remain unchanged.
