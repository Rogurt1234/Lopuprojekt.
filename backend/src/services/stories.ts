import { db } from '../db/client.js';
import { serializeArticle } from './news.js';
import { normalizeTitle } from '../lib/news-normalization.js';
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
  const rows = await db.article.findMany({
    where: { publishedAt: { gte: new Date(Date.now() - 36 * 3600_000) }, source: { active: true } },
    orderBy: [{ publishedAt: 'desc' }, { id: 'desc' }],
    take: 1000,
  });
  const vectors = tfidfVectors(rows.map((row) => `${row.title} ${row.title} ${row.summary}`));
  const parents = rows.map((_, i) => i);
  const root = (i: number): number => (parents[i] === i ? i : (parents[i] = root(parents[i]!)));
  for (let i = 0; i < rows.length; i++)
    for (let j = i + 1; j < rows.length; j++)
      if (
        rows[i]!.sourceId !== rows[j]!.sourceId &&
        rows[i]!.region === rows[j]!.region &&
        cosineSimilarity(vectors[i]!, vectors[j]!) >= 0.32
      )
        parents[root(j)] = root(i);
  const groups = new Map<number, typeof rows>();
  for (let i = 0; i < rows.length; i++) {
    const key = root(i);
    groups.set(key, [...(groups.get(key) ?? []), rows[i]!]);
  }
  for (const group of groups.values()) {
    if (new Set(group.map((row) => row.sourceId)).size < 2) continue;
    const existing = group
      .map((row) => row.storyId)
      .filter((id): id is string => id !== null)
      .sort()[0];
    const story = existing ? await db.story.findUnique({ where: { id: existing } }) : null;
    const saved = story ?? (await db.story.create({ data: { title: group[0]!.title } }));
    await db.article.updateMany({
      where: { id: { in: group.map((row) => row.id) } },
      data: { storyId: saved.id },
    });
  }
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
        where: { source: { active: true }, ...(region ? { region } : {}) },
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
        outletCount = new Set(articles.map((article) => article.source)).size;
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
