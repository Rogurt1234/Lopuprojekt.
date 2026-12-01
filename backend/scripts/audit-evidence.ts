import 'dotenv/config';
import { writeFile } from 'node:fs/promises';
import { db } from '../src/db/client.js';
import { feedHealth } from '../src/services/feed-health.js';
import { assertDatabaseMode } from '../src/services/runtime.js';
import { config } from '../src/config.js';
import {
  eventSignature,
  sameHeadlineEvent,
  normalizeTitle,
} from '../src/lib/news-normalization.js';
import { healthSchema, endpoints } from '../src/api/schemas.js';
import { z } from 'zod';
if (config.MOCK_MODE) throw new Error('Evidence requires real mode.');
await assertDatabaseMode();
try {
  const base = `http://127.0.0.1:${config.PORT}`;
  const runtime = healthSchema.parse(
    await (await fetch(base + '/health', { signal: AbortSignal.timeout(10000) })).json(),
  );
  if (runtime.mode !== 'real') throw new Error('Evidence refuses a mock HTTP server.');
  const newsPayload = (await (
    await fetch(base + '/api/v1/news?sort=top&limit=20', { signal: AbortSignal.timeout(30000) })
  ).json()) as unknown;
  endpoints.find((endpoint) => endpoint.path === '/news')!.response!.parse(newsPayload);
  const { items } = z
    .object({
      items: z.array(
        z.object({
          id: z.string(),
          source: z.string(),
          category: z.string(),
          topic: z.string().nullable(),
          storyId: z.string().nullable(),
          title: z.string(),
          publishedAt: z.string(),
        }),
      ),
    })
    .parse(newsPayload);
  const counts = (values: string[]) =>
    Object.fromEntries(
      [...new Set(values)].map((value) => [value, values.filter((item) => item === value).length]),
    );
  let consecutive = 0,
    maxConsecutive = 0,
    previous = '';
  for (const item of items) {
    consecutive = item.source === previous ? consecutive + 1 : 1;
    maxConsecutive = Math.max(maxConsecutive, consecutive);
    previous = item.source;
  }
  const categories = counts(items.slice(0, 10).map((item) => item.category)),
    topics = counts(items.slice(0, 10).map((item) => item.topic ?? item.category)),
    sources = counts(items.map((item) => item.source)),
    clusters = items.flatMap((item) => (item.storyId ? [item.storyId] : []));
  const ranking = {
    items: items.length,
    topTenCategories: categories,
    topTenTopics: topics,
    topTwentySources: sources,
    maxConsecutiveSource: maxConsecutive,
    duplicateIds: items.length - new Set(items.map((item) => item.id)).size,
    duplicateClusters: clusters.length - new Set(clusters).size,
    duplicateHeadlines:
      items.length - new Set(items.map((item) => normalizeTitle(item.title))).size,
    duplicateParaphrases: items.reduce(
      (total, item, index) =>
        total +
        items
          .slice(0, index)
          .filter(
            (previous) =>
              previous.category === item.category &&
              Math.abs(Date.parse(previous.publishedAt) - Date.parse(item.publishedAt)) <=
                36 * 3600_000 &&
              sameHeadlineEvent(eventSignature(previous.title), eventSignature(item.title)),
          ).length,
      0,
    ),
  };
  const rankingCapsPass =
    Object.values(categories).every((value) => value <= 2) &&
    Object.values(topics).every((value) => value <= 2) &&
    Object.values(sources).every((value) => value <= 3) &&
    maxConsecutive <= 2 &&
    ranking.duplicateIds === 0 &&
    ranking.duplicateClusters === 0 &&
    ranking.duplicateHeadlines === 0 &&
    ranking.duplicateParaphrases === 0;
  const [health, jobs, newest, origins, newsCron] = await Promise.all([
    feedHealth(),
    db.jobRun.findMany({ where: { trigger: 'cron' }, orderBy: { startedAt: 'desc' }, take: 20 }),
    db.article.findFirst({ orderBy: { publishedAt: 'desc' }, select: { publishedAt: true } }),
    db.article.groupBy({ by: ['origin'], _count: true }),
    db.jobRun.findFirst({
      where: { name: 'news', trigger: 'cron', status: 'success' },
      orderBy: { finishedAt: 'desc' },
    }),
  ]);
  const evidence = {
    recordedAt: new Date().toISOString(),
    newestArticleAt: newest?.publishedAt.toISOString() ?? null,
    origins,
    runtime,
    ranking,
    checks: {
      rankingCapsPass,
      newsCronObserved: Boolean(newsCron),
    },
    feeds: health,
    jobs,
    newsCron,
  };
  await writeFile('verification/audit-evidence.json', JSON.stringify(evidence, null, 2) + '\n');
  console.log(JSON.stringify(evidence, null, 2));
  if (!rankingCapsPass) process.exitCode = 1;
} finally {
  await db.$disconnect();
}
