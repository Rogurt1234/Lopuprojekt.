import { databaseWrite } from '../db/write.js';
import { db } from '../db/client.js';
import { serializeArticle } from './news.js';
import { normalizeTitle, eventSignature, sameHeadlineEvent } from '../lib/news-normalization.js';
import { singleFlight } from './cache.js';
import { outletId } from './news-ranking.js';
export const STOPWORDS = new Set(
  'the and that this with from have has are was were for into over after before will said says their they its our your about news eesti ning kui see on et ka aga või kes mis üks oma üle alla seda selle olnud aasta täna uus uue tõttu eest seda veel kui siis läbi'.split(
    ' ',
  ),
);
export function keywords(text: string) {
  return normalizeTitle(text)
    .split(' ')
    .filter((word) => word.length >= 4 && !STOPWORDS.has(word) && !/^[0-9]+$/.test(word));
}
export function tfidfVectors(documents: string[]) {
  const tokens = documents.map(keywords),
    frequencies = new Map<string, number>();
  for (const document of tokens)
    for (const term of new Set(document)) frequencies.set(term, (frequencies.get(term) ?? 0) + 1);
  return tokens.map((document) => {
    const counts = new Map<string, number>();
    for (const term of document) counts.set(term, (counts.get(term) ?? 0) + 1);
    return new Map(
      [...counts].map(([term, count]) => [
        term,
        (1 + Math.log(count)) *
          (1 + Math.log((documents.length + 1) / ((frequencies.get(term) ?? 0) + 1))),
      ]),
    );
  });
}
export function cosineSimilarity(left: Map<string, number>, right: Map<string, number>) {
  let dot = 0,
    a = 0,
    b = 0;
  for (const [term, value] of left) {
    dot += value * (right.get(term) ?? 0);
    a += value * value;
  }
  for (const value of right.values()) b += value * value;
  return a && b ? dot / Math.sqrt(a * b) : 0;
}
export async function clusterStories() {
  return singleFlight('story-clustering', async () => {
    const rows = await db.article.findMany({
      where: {
        publishedAt: { gte: new Date(Date.now() - 36 * 3600_000) },
        source: { active: true },
      },
      orderBy: [{ publishedAt: 'desc' }, { id: 'desc' }],
      take: 1000,
    });
    const vectors = tfidfVectors(rows.map((row) => `${row.title} ${row.title} ${row.summary}`));
    const titles = tfidfVectors(rows.map((row) => row.title));
    const events = rows.map((row) => eventSignature(row.title));
    const groups: number[][] = [];
    for (let i = 0; i < rows.length; i++) {
      const group = groups.find((indices) => {
        const lead = indices[0]!;
        return (
          rows[i]!.region === rows[lead]!.region &&
          rows[i]!.category === rows[lead]!.category &&
          indices.every(
            (index) =>
              (cosineSimilarity(titles[i]!, titles[index]!) >= 0.35 &&
                cosineSimilarity(vectors[i]!, vectors[index]!) >= 0.5) ||
              sameHeadlineEvent(events[i]!, events[index]!),
          )
        );
      });
      if (group) group.push(i);
      else groups.push([i]);
    }
    const used = new Set<string>();
    await databaseWrite(() =>
      db.$transaction(
        async (tx) => {
          await tx.article.updateMany({
            where: { id: { in: rows.map((row) => row.id) } },
            data: { storyId: null },
          });
          for (const indices of groups) {
            const group = indices.map((index) => rows[index]!);
            if (new Set(group.map((row) => outletId(row.sourceId))).size < 2) continue;
            const existing = group
              .map((row) => row.storyId)
              .filter((id): id is string => id !== null && !used.has(id))
              .sort()[0];
            const story = existing ? await tx.story.findUnique({ where: { id: existing } }) : null;
            const saved = story ?? (await tx.story.create({ data: { title: group[0]!.title } }));
            used.add(saved.id);
            await tx.article.updateMany({
              where: { id: { in: group.map((row) => row.id) } },
              data: { storyId: saved.id },
            });
          }
        },
        { timeout: 30000, maxWait: 30000 },
      ),
    );
  });
}
export async function getStories(limit = 20, region?: string, userId?: string) {
  await clusterStories();
  const rows = await db.story.findMany({
    where: {
      articles: {
        some: {
          publishedAt: { gte: new Date(Date.now() - 36 * 3600_000) },
          ...(region ? { region } : {}),
        },
      },
    },
    include: {
      articles: {
        where: {
          source: { active: true },
          publishedAt: { gte: new Date(Date.now() - 36 * 3600_000) },
          ...(region ? { region } : {}),
        },
        orderBy: [{ publishedAt: 'desc' }, { id: 'desc' }],
        include: {
          source: true,
          saved: { where: { userId: userId ?? '' }, select: { userId: true } },
        },
      },
    },
  });
  const stories = rows
    .flatMap((row) => {
      const articles = row.articles.map(serializeArticle),
        outletCount = new Set(articles.map((article) => outletId(article.source))).size;
      if (outletCount < 2) return [];
      return [
        {
          id: row.id,
          title: row.title,
          lead: articles[0]!,
          articles,
          outletCount,
          updatedAt: row.updatedAt.toISOString(),
        },
      ];
    })
    .sort(
      (a, b) =>
        b.outletCount - a.outletCount || b.lead.publishedAt.localeCompare(a.lead.publishedAt),
    )
    .slice(0, limit);
  return { stories, updatedAt: new Date().toISOString(), stale: false };
}
export async function trendingTopics() {
  const now = Date.now(),
    cutoff = now - 24 * 3600_000;
  const rows = await db.article.findMany({
    where: { publishedAt: { gte: new Date(cutoff - 7 * 86400_000) }, source: { active: true } },
    select: { title: true, summary: true, publishedAt: true },
  });
  const current = new Map<string, number>(),
    baseline = new Map<string, number>();
  for (const row of rows) {
    const target = row.publishedAt.getTime() >= cutoff ? current : baseline;
    for (const term of new Set(keywords(`${row.title} ${row.summary}`)))
      target.set(term, (target.get(term) ?? 0) + 1);
  }
  const topics = [...current]
    .filter(([, count]) => count >= 2)
    .map(([keyword, count]) => {
      const baselineDaily = (baseline.get(keyword) ?? 0) / 7;
      return {
        keyword,
        count,
        baselineDaily,
        growthPct: ((count - baselineDaily) / Math.max(1, baselineDaily)) * 100,
      };
    })
    .sort(
      (a, b) =>
        b.growthPct - a.growthPct || b.count - a.count || a.keyword.localeCompare(b.keyword, 'et'),
    )
    .slice(0, 20);
  return { topics, updatedAt: new Date().toISOString(), stale: false };
}
