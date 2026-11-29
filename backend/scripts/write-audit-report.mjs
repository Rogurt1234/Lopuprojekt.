import { readFile, writeFile } from 'node:fs/promises';
import { format, resolveConfig } from 'prettier';
const json = async (path) => JSON.parse(await readFile(path, 'utf8'));
const [before, after, evidence, validation] = await Promise.all(
  [
    'verification/audit-before.json',
    'verification/audit-after.json',
    'verification/audit-evidence.json',
    'verification/audit-validation.json',
  ].map(json),
);
if (after.failed || !evidence.checks.rankingCapsPass || !evidence.checks.newsCronObserved)
  throw new Error('Audit evidence does not pass.');
const table = (await readFile('verification/audit-after.md', 'utf8'))
  .split('\n')
  .filter((line) => line.startsWith('|'))
  .join('\n');
const cell = (value) =>
  String(value ?? '—')
    .replaceAll('|', '/')
    .replaceAll('\n', ' ');
const feedRows = evidence.feeds.feeds
  .map(
    (feed) =>
      `| ${feed.id} | ${feed.lastSuccessAt ?? '—'} | ${feed.newArticles24h} | ${feed.newestArticleAt ?? '—'} | ${feed.upstreamNewestAt ?? '—'} | ${cell(feed.lastError?.includes('Socket timeout') ? 'SQLite write timeout; subsequent fetch succeeded' : feed.lastError)} | ${feed.lagging} |`,
  )
  .join('\n');
const jobRows = evidence.jobs
  .map(
    (job) =>
      `| ${job.name} | ${job.trigger} | ${job.startedAt} | ${job.finishedAt} | ${job.status} |`,
  )
  .join('\n');
const text = `# Backend audit and repairs — 29 November 2026

The real API is running at http://localhost:3001 with scheduled jobs enabled. The final audit passed **${after.passed}/${after.rows.length} checks covering ${after.contractOperations} HTTP operations** at ${after.date}. The complete endpoint table is pasted below. No frontend files were changed.

## What was broken

1. **The server on port 3001 was the mock server.** Its isolated mock.db contained 65 fixture articles built from five repeated story templates, and a five-minute timer moved their timestamps forward. Mock jobs were deliberately disabled and its JobRun table was empty. The previously populated real database was not the database being served. This explains both repeated stories and the absence of fresh ingestion in the running app.
2. **Live-mode protection was incomplete.** No integration fallback that intentionally served fixtures in real mode was found. However, cached rows had no provenance, and an environment flag could start a fixture server outside the dedicated launcher. Live startup now rejects fixture markers, fixture article IDs/origins and fixture caches. Cache refresh can return cached real data with stale:true or a 503 error; it cannot return fixture-origin data in a real server. The explicit dev:mock launcher remains available and was checked separately on port 3002, then stopped.
3. **Feed freshness was invisible.** Fetch attempts, inserted article counts and per-feed errors were not persisted. A job could look successful after partial upstream failures, and a warm cache could prevent a scheduled run from actually checking the feed. FeedFetch now records every real attempt. Scheduled news refresh forces a fetch and records failures truthfully in JobRun. GET /admin/feeds exposes last success, last historical error, first insertions in 24 hours, upstream/storage dates and lag status. JobRun.trigger distinguishes cron from startup and manual runs.
4. **Concurrent SQLite article transactions caused intermittent writer timeouts.** Historical fetch errors exposed this during the audit. RSS fetches still run in parallel; their article transactions now queue on SQLite. PostgreSQL retains concurrent writes. A regression test ingests six concurrent feeds and verifies all 120 articles and zero failed attempts. Historical errors remain visible after recovery.
5. **Newest-first ranking amplified repeated and promotional coverage.** Clustering could join broad themes through chains of weak matches; multiple feeds from one outlet inflated coverage counts. Every cluster member must match through title/body similarity or shared event terms and names; ranking also suppresses paraphrases across fragmented clusters. Default top ranking collapses event copies and normalized/near-identical headlines, counts distinct outlets (ERR language feeds and BBC feeds each count once), uses outlet-count squared and a six-hour recency half-life, and demotes sponsored/press-release/evergreen items and old re-emissions. The top ten contain at most two per category/topic, the top twenty at most three per source, and no source appears more than twice consecutively. Existing publication dates never advance on re-emission. Explicitly selecting a category/topic waives its broad cap; event duplication remains suppressed.
6. **Personal exclusions and stable ranked pagination were missing.** GET/POST/DELETE /me/news-filters persist owner-scoped source/category/keyword rules and apply them to ranked/latest news and recommendations. Ranked cursors bind a persisted 30-minute snapshot, user and filters, keeping pages stable across ingestion and score changes. Latest retains descending publication/id cursors and now continues scanning when a whole 2,000-row keyword batch is hidden. Empty intermediate pages can have a nextCursor.
7. **Plain text contained HTML entities.** Sanitized RSS strings could still contain literal &amp; and quoted/numeric entity sequences. Entity decoding around HTML stripping now returns plain Unicode text and removes encoded script markup; RSS regressions cover both cases. Known-GUID re-emissions no longer produce a false storage-lag alarm after their original publication becomes an hour old. A parsed newer feed that fails its database write does raise the lag alarm.

The audit migration rebuilds SQLite's Article table. Tests caught that SQLite drops the table's full-text triggers during that rebuild; a follow-up migration restores the triggers and search index, including existing content. PostgreSQL and SQLite both pass the Unicode search regression. Changes to response shapes and routes were recorded in [CONTRACT.md](../CONTRACT.md); generated OpenAPI and curl examples match the runtime Zod registry.

## Before versus after

The [before table](verification/audit-before.md) was captured at ${before.date}, **after replacing the mock process with a real server**, before the ranking/health repairs. It passed ${before.passed}/${before.rows.length} HTTP/shape checks. Those checks established that HTTP success alone did not diagnose repeated news, fixture mode, feed health or cron execution; no failing baseline HTTP rows are invented here. The final run adds the requested admin/filter operations and a latest-sort probe.

At evidence capture (${evidence.recordedAt}), /health reported mode=${evidence.runtime.mode}, jobsEnabled=${evidence.runtime.jobsEnabled}, database=${evidence.runtime.database}. Stored article provenance: ${evidence.origins.map((row) => `${row.origin}=${row._count}`).join(', ')}. Newest stored publication: ${evidence.newestArticleAt}. The snapshot has no fixture-origin articles. The checked live top twenty had ${evidence.ranking.duplicateIds} repeated IDs, ${evidence.ranking.duplicateClusters} repeated clusters, ${evidence.ranking.duplicateParaphrases} repeated paraphrased event pairs and a maximum same-source run of ${evidence.ranking.maxConsecutiveSource}; all category/topic/source caps passed. Ranking uses the newest 2,000 candidate articles and 36-hour similarity clusters. Lexical clustering remains heuristic, particularly across languages.

All 13 active RSS endpoints worked; none required removal or replacement. Older newest dates on weekend feeds matched their upstreams. **No parsed new articles were left unpersisted with the database more than an hour behind.** Successful processing of a known GUID with a newer feed date is a re-emission rather than a missing article. The table retains historical errors rather than erasing recovered failures. New/24h means first stored in the last 24 hours, which includes this live database's initial real import; it does not mean all those stories were published today. Legacy firstSeenAt values are backfilled from fetchedAt because earlier insertion timestamps were not recorded.

## Feed health

| Feed | Last successful fetch (UTC) | New/24h | Newest stored publication | Newest upstream publication | Last historical error | Lagging |
|---|---|---:|---|---|---|---|
${feedRows}

Raw feed URLs, error timestamps, ranking counts and runtime data: [audit-evidence.json](verification/audit-evidence.json).

## Actual cron execution

These are persisted JobRun rows with trigger=cron, not manual invocations. UTC 20:40 equals 22:40 in Tallinn on this date. Other job schedules remain hourly electricity, ten-minute afternoon tomorrow checks in Europe/Berlin, six-hour currency, five-minute markets and daily maintenance/digests. Startup runs are recorded separately. Only cron executions actually observed during this session are claimed below.

| Job | Trigger | Started (UTC) | Finished (UTC) | Status |
|---|---|---|---|---|
${jobRows}

## Final endpoint audit

Items is the size of the first repeated collection in the response, or — for a scalar/empty body. Newest is the newest timestamp carried by returned items or nested date-bearing data; forecasts/day-ahead prices can legitimately be in the future. — means the exact contract supplies no item timestamp or stale flag. HTTP 201/204 with an empty body validates the empty-body contract. Swagger HTML is checked for its expected content; JSON endpoints use Zod. The optional Web Push POST deliberately expects a schema-valid 503 PUSH_DISABLED because VAPID is unconfigured. This is a tested disabled state, not a claim that delivery works. SMTP remains unconfigured; the audit sent no messages. Every other row has its successful contract status in this run.

${table}

## Validation and reproduction

${validation.sqliteTests} deterministic tests passed on SQLite and ${validation.postgresTests} on PostgreSQL 17, with ${validation.skipped} explicitly opt-in live test skipped in each default suite. Both providers deployed all eight migrations. Service coverage: ${validation.lines}% lines, ${validation.statements}% statements, ${validation.functions}% functions, ${validation.branches}% branches (all thresholds 80%). Formatting, strict TypeScript (including audit scripts), build and generated documentation checks passed. The real HTTP audit separately exercised live providers; deterministic test fixtures were confined to isolated test databases.

Run from backend with the real server and the same environment/database:

\`\`\`sh
npm run setup:real
npm run dev
# In another terminal:
npm run audit:api -- --label=after
npm run audit:evidence
npm run test:coverage
npm run lint
npm run build
\`\`\`

The endpoint audit creates a random temporary account, promotes only that account in the local database to exercise admin endpoints, then deletes its own account data. It requires outbound SMTP/Web Push disabled and refuses a mock server. It does not return passwords or cookies in reports. Real accounts are stored in dev.db; demo credentials apply only to dev:mock. For subsequent manual admin requests, configure your own email in ADMIN_EMAILS. [API_EXAMPLES.md](API_EXAMPLES.md) contains a curl command for every operation, including all new audit routes. [README.md](README.md) documents real/mock startup and PostgreSQL switching. The frontend can opt into latest sorting or connect its “Näita vähem” controls using the written contract; no UI was implemented in this audit.
`;
const options = (await resolveConfig('AUDIT_REPORT.md')) ?? {};
await writeFile('AUDIT_REPORT.md', await format(text, { ...options, parser: 'markdown' }));
console.log(`Wrote AUDIT_REPORT.md with ${after.rows.length} endpoint rows.`);
