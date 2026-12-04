import { db } from '../db/client.js';
import { logger } from '../logger.js';
import { officialFeedDecision } from './official-sources/policy.js';
export async function feedHealth() {
  const official = await officialFeedDecision();
  const sources = await db.newsSource.findMany({ orderBy: { id: 'asc' } }),
    now = Date.now(),
    failed = new Set<string>();
  const feeds = await Promise.all(
    sources.map(async (source) => {
      const paused = source.official && !official.available;
      const [latest, success, failure, newArticles24h, newest] = await Promise.all([
        db.feedFetch.findFirst({ where: { sourceId: source.id }, orderBy: { startedAt: 'desc' } }),
        db.feedFetch.findFirst({
          where: { sourceId: source.id, status: 'success' },
          orderBy: { finishedAt: 'desc' },
        }),
        db.feedFetch.findFirst({
          where: { sourceId: source.id, status: 'failed' },
          orderBy: { finishedAt: 'desc' },
        }),
        db.article.count({
          where: { sourceId: source.id, firstSeenAt: { gte: new Date(now - 86400_000) } },
        }),
        db.article.findFirst({
          where: { sourceId: source.id },
          orderBy: { publishedAt: 'desc' },
          select: { publishedAt: true },
        }),
      ]);
      if (source.active && !paused && (!success || latest?.status === 'failed'))
        failed.add(source.id);
      const upstreamNewestAt = latest?.upstreamNewestAt ?? success?.upstreamNewestAt ?? null;
      return {
        id: source.id,
        name: source.name,
        feedUrl: source.feedUrl,
        active: source.active,
        language: source.language,
        region: source.region,
        category: source.category,
        lastAttemptAt: latest?.startedAt.toISOString() ?? null,
        lastSuccessAt: success?.finishedAt?.toISOString() ?? null,
        lastError: paused
          ? official.reason === 'FLAGS_UNAVAILABLE'
            ? 'FEATURE_FLAGS_UNAVAILABLE'
            : 'FEATURE_DISABLED'
          : (failure?.error ?? null),
        lastErrorAt: paused ? null : (failure?.finishedAt?.toISOString() ?? null),
        newArticles24h,
        newestArticleAt: newest?.publishedAt.toISOString() ?? null,
        upstreamNewestAt: upstreamNewestAt?.toISOString() ?? null,
        lagging: Boolean(
          !paused &&
            latest?.status === 'failed' &&
            latest.upstreamNewestAt &&
            (!newest ||
              (newest.publishedAt.getTime() < now - 3600_000 &&
                latest.upstreamNewestAt.getTime() > newest.publishedAt.getTime() + 60_000)),
        ),
      };
    }),
  );
  return {
    feeds,
    updatedAt: new Date().toISOString(),
    stale: failed.size > 0 || feeds.some((feed) => feed.active && feed.lagging),
  };
}
export async function logFeedHealth() {
  const report = await feedHealth();
  for (const feed of report.feeds) logger.info(feed, 'RSS feed health');
  return report;
}
