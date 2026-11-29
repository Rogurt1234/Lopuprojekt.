import { createHash } from 'node:crypto';
import Parser from 'rss-parser';
import sanitize from 'sanitize-html';
import { z } from 'zod';
import type { Prisma, NewsSource } from '@prisma/client';
import { db } from '../db/client.js';
import { fetchText } from '../lib/http.js';
import { AppError } from '../lib/errors.js';
import { cached } from './cache.js';
import { logger } from '../logger.js';
import {
  normalizeArticleUrl,
  normalizeTitle,
  titleSimilarity,
  categoryForTopic,
} from '../lib/news-normalization.js';

export const textOnly = (html: string) =>
  sanitize(html, { allowedTags: [], allowedAttributes: {} }).replace(/\s+/g, ' ').trim();
export function safeUrl(value: string | undefined) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.toString() : null;
  } catch {
    return null;
  }
}
export function canonicalUrl(value: string) {
  return normalizeArticleUrl(value);
}
export type NewsCandidate = {
  guid: string;
  url: string;
  title: string;
  summary: string;
  imageUrl: string | null;
  topic: string | null;
  publishedAt: Date;
};
export function deduplicateArticles(items: readonly NewsCandidate[]) {
  const guids = new Set<string>(),
    urls = new Set<string>();
  return items
    .filter((item) => {
      const url = canonicalUrl(item.url);
      if (guids.has(item.guid) || urls.has(url)) return false;
      guids.add(item.guid);
      urls.add(url);
      return true;
    })
    .filter(
      (item, index, all) =>
        !all
          .slice(0, index)
          .some(
            (previous) =>
              normalizeTitle(previous.title) === normalizeTitle(item.title) ||
              (Math.abs(previous.publishedAt.getTime() - item.publishedAt.getTime()) <=
                48 * 3600_000 &&
                titleSimilarity(previous.title, item.title) > 0.85),
          ),
    );
}
export function classifyTopic(value: string): string | null {
  const rules: [string, RegExp][] = [
    ['sports', /sport|jalgpall|korvpall|football|olümp|olympic/i],
    ['business', /majandus|äri|börs|rahandus|business|econom|stock market/i],
    ['technology', /tehnoloog|technology|cyber|küber|tarkvara/i],
    ['science', /teadus|science|kosmos|space research/i],
    ['health', /tervis|health|meditsiin|haigla/i],
    ['culture', /kultuur|culture|muusika|music|teater/i],
    ['world', /välismaa|maailm|world|ukrain|venemaa|russia|international/i],
    ['estonia', /eesti|estonia|tallinn|tartu|riigikogu/i],
  ];
  return rules.find(([, rule]) => rule.test(value))?.[0] ?? null;
}
type FeedItem = Parser.Item & {
  'media:content'?: { $?: { url?: string } };
  'media:thumbnail'?: { $?: { url?: string } };
};
const parser = new Parser<Record<string, never>, FeedItem>({
  customFields: { item: ['media:content', 'media:thumbnail'] },
});
export async function parseFeed(xml: string, sourceId: string): Promise<NewsCandidate[]> {
  if (/<!DOCTYPE|<!ENTITY/i.test(xml)) throw new Error('RSS document declarations are not allowed');
  const feed = await parser.parseString(xml);
  const candidates: NewsCandidate[] = [];
  for (const item of feed.items.slice(0, 200)) {
    const url = safeUrl(item.link),
      title = textOnly(item.title ?? '').slice(0, 500);
    const publishedAt = new Date(item.isoDate ?? item.pubDate ?? '');
    if (!url || !title || !Number.isFinite(publishedAt.getTime())) continue;
    const canonical = canonicalUrl(url);
    const rawGuid = item.guid ?? canonical;
    const categories = (item.categories ?? []).flatMap((category) => {
      if (typeof category === 'string') return [category];
      const parsed = z.object({ _: z.string() }).safeParse(category);
      return parsed.success ? [parsed.data._] : [];
    });
    candidates.push({
      guid: `${sourceId}:${createHash('sha256').update(rawGuid).digest('hex')}`,
      url: canonical,
      title,
      summary: textOnly(item.content ?? item.summary ?? item.contentSnippet ?? '').slice(0, 1500),
      imageUrl: safeUrl(
        item['media:content']?.$?.url ??
          item['media:thumbnail']?.$?.url ??
          (item.enclosure?.type?.startsWith('image/') ? item.enclosure.url : undefined),
      ),
      topic: classifyTopic([...categories, title].join(' ')),
      publishedAt,
    });
  }
  return deduplicateArticles(candidates);
}
export async function ingestFeed(source: NewsSource) {
  return cached(
    `rss:${source.id}`,
    10 * 60_000,
    z.object({ count: z.number() }).parse,
    async () => {
      const candidates = await parseFeed(await fetchText(source.feedUrl), source.id);
      if (!candidates.length) throw new Error(`Feed ${source.id} has no valid articles`);
      await db.$transaction(
        async (tx) => {
          for (const item of candidates) {
            const existing = await tx.article.findFirst({
              where: {
                OR: [
                  { guid: item.guid },
                  { normalizedUrl: canonicalUrl(item.url) },
                  { sourceId: source.id, normalizedTitle: normalizeTitle(item.title) },
                ],
              },
            });
            if (existing) {
              if (existing.sourceId === source.id) {
                const { guid: _guid, url: _url, ...content } = item;
                await tx.article.update({
                  where: { id: existing.id },
                  data: {
                    ...content,
                    fetchedAt: new Date(),
                    normalizedTitle: normalizeTitle(item.title),
                    region: source.region,
                    category:
                      source.category === 'world' ? categoryForTopic(item.topic) : source.category,
                  },
                });
              }
            } else {
              const recent = await tx.article.findMany({
                where: {
                  sourceId: source.id,
                  publishedAt: {
                    gte: new Date(item.publishedAt.getTime() - 48 * 3600_000),
                    lte: new Date(item.publishedAt.getTime() + 48 * 3600_000),
                  },
                },
                select: { title: true },
              });
              if (recent.some((article) => titleSimilarity(article.title, item.title) > 0.85))
                continue;
              await tx.article.create({
                data: {
                  ...item,
                  sourceId: source.id,
                  normalizedUrl: canonicalUrl(item.url),
                  normalizedTitle: normalizeTitle(item.title),
                  region: source.region,
                  category:
                    source.category === 'world' ? categoryForTopic(item.topic) : source.category,
                },
              });
            }
          }
        },
        { timeout: 30000, maxWait: 30000 },
      );
      return { count: candidates.length };
    },
  );
}
export async function refreshNews(sourceIds?: string[]) {
  const sources = await db.newsSource.findMany({
    where: { active: true, ...(sourceIds ? { id: { in: sourceIds } } : {}) },
  });
  const results = await Promise.allSettled(sources.map(ingestFeed));
  results.forEach((result, index) => {
    if (result.status === 'rejected')
      logger.warn(
        { source: sources[index]?.id, err: result.reason as unknown },
        'News feed unavailable',
      );
  });
  return results;
}
const cursorSchema = z
  .object({ publishedAt: z.iso.datetime(), id: z.string().min(1).max(100) })
  .strict();
export function decodeCursor(cursor: string) {
  try {
    if (!/^[\w-]+$/.test(cursor)) throw new Error();
    return cursorSchema.parse(
      JSON.parse(Buffer.from(cursor, 'base64url').toString('utf8')) as unknown,
    );
  } catch {
    throw new AppError(400, 'INVALID_CURSOR', 'Invalid news cursor.');
  }
}
const articleInclude = {
  source: true,
  saved: { select: { userId: true }, where: { userId: '' } },
} satisfies Prisma.ArticleInclude;
type ArticleRow = Prisma.ArticleGetPayload<{ include: typeof articleInclude }>;
export function serializeArticle(row: ArticleRow) {
  return {
    id: row.id,
    title: row.title,
    summary: row.summary,
    url: row.url,
    source: row.sourceId,
    sourceName: row.source.name,
    topic: row.topic,
    publishedAt: row.publishedAt.toISOString(),
    imageUrl: row.imageUrl,
    saved: row.saved.length > 0,
    region: row.region,
    category: row.category,
    storyId: row.storyId,
  };
}
export async function getNews(
  query: {
    source?: string;
    topic?: string;
    cursor?: string;
    limit: number;
    region?: string;
    category?: string;
  },
  userId?: string,
) {
  const cursor = query.cursor ? decodeCursor(query.cursor) : null;
  if (
    query.source &&
    !(await db.newsSource.findFirst({ where: { id: query.source, active: true } }))
  )
    throw new AppError(400, 'INVALID_SOURCE', 'Unknown or inactive source.');
  const selected = await db.newsSource.findMany({
    where: {
      active: true,
      ...(query.source ? { id: query.source } : {}),
      ...(query.region ? { region: query.region } : {}),
    },
    select: { id: true },
  });
  const results = await refreshNews(selected.map((source) => source.id));
  const where: Prisma.ArticleWhereInput = {
    source: { active: true },
    ...(query.source ? { sourceId: query.source } : {}),
    ...(query.topic ? { topic: query.topic } : {}),
    ...(query.region ? { region: query.region } : {}),
    ...(query.category ? { category: query.category } : {}),
    ...(cursor
      ? {
          OR: [
            { publishedAt: { lt: new Date(cursor.publishedAt) } },
            { publishedAt: new Date(cursor.publishedAt), id: { lt: cursor.id } },
          ],
        }
      : {}),
  };
  const rows = await db.article.findMany({
    where,
    orderBy: [{ publishedAt: 'desc' }, { id: 'desc' }],
    take: query.limit + 1,
    include: { source: true, saved: { where: { userId: userId ?? '' }, select: { userId: true } } },
  });
  const successful = results.flatMap((result) =>
    result.status === 'fulfilled' ? [result.value] : [],
  );
  if (!successful.length && !rows.length)
    throw new AppError(503, 'UPSTREAM_UNAVAILABLE', 'News providers are unavailable.');
  const last = rows[query.limit - 1];
  const stamps = successful.map((result) => result.updatedAt).sort();
  return {
    items: rows.slice(0, query.limit).map(serializeArticle),
    nextCursor:
      rows.length > query.limit && last
        ? Buffer.from(
            JSON.stringify({ publishedAt: last.publishedAt.toISOString(), id: last.id }),
          ).toString('base64url')
        : null,
    updatedAt: stamps[0] ?? rows[0]!.fetchedAt.toISOString(),
    stale: results.some((result) => result.status === 'rejected' || result.value.stale),
  };
}
