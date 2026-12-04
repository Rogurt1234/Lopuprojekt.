import { Prisma } from '@prisma/client';
import { DateTime } from 'luxon';
import { db } from './client.js';
import { config } from '../config.js';
import { ZONE } from '../lib/time.js';
import { serializeArticle } from '../services/news.js';
import { normalizeTitle } from '../lib/news-normalization.js';
import { databaseTimestamp } from './timestamps.js';
import { searchGrams, wordSearchScore } from '../lib/fuzzy-search.js';
export type SearchInput = { q: string; from?: string; to?: string; source?: string; limit: number };
interface ArticleSearchRepository {
  search(input: SearchInput): Promise<{ ids: string[]; total: number }>;
  fuzzy(input: SearchInput): Promise<{ ids: string[]; truncated: boolean }>;
}
function filters(input: SearchInput) {
  return Prisma.sql`AND s."active" = ${true} AND NOT EXISTS (SELECT 1 FROM "StoryCuration" c WHERE c."storyId"=a."storyId" AND c."mode"='hide' AND c."expiresAt">${databaseTimestamp(new Date())}) ${input.source ? Prisma.sql`AND a."sourceId" = ${input.source}` : Prisma.empty} ${input.from ? Prisma.sql`AND a."publishedAt" >= ${databaseTimestamp(DateTime.fromISO(input.from, { zone: ZONE }).startOf('day').toJSDate())}` : Prisma.empty} ${input.to ? Prisma.sql`AND a."publishedAt" < ${databaseTimestamp(DateTime.fromISO(input.to, { zone: ZONE }).plus({ days: 1 }).startOf('day').toJSDate())}` : Prisma.empty}`;
}
class SqliteSearch implements ArticleSearchRepository {
  async search(input: SearchInput) {
    const terms = input.q.match(/[\p{L}\p{N}]+/gu) ?? [];
    if (!terms.length) return { ids: [], total: 0 };
    const match = terms.map((term) => `"${term}"*`).join(' AND ');
    const [rows, count] = await Promise.all([
      db.$queryRaw<{ id: string }[]>(
        Prisma.sql`SELECT a."id" FROM "ArticleSearch" f JOIN "Article" a ON a.rowid=f.rowid JOIN "NewsSource" s ON s.id=a."sourceId" WHERE "ArticleSearch" MATCH ${match} ${filters(input)} ORDER BY bm25("ArticleSearch"),a."publishedAt" DESC,a.id DESC LIMIT ${input.limit}`,
      ),
      db.$queryRaw<{ total: bigint }[]>(
        Prisma.sql`SELECT COUNT(*) AS total FROM "ArticleSearch" f JOIN "Article" a ON a.rowid=f.rowid JOIN "NewsSource" s ON s.id=a."sourceId" WHERE "ArticleSearch" MATCH ${match} ${filters(input)}`,
      ),
    ]);
    return { ids: rows.map((row) => row.id), total: Number(count[0]?.total ?? 0) };
  }
  async fuzzy(input: SearchInput) {
    const grams = [
      ...new Set(
        (normalizeTitle(input.q).match(/[\p{L}\p{N}]+/gu) ?? []).flatMap((term) => [
          ...searchGrams(term),
        ]),
      ),
    ].slice(0, 32);
    if (!grams.length) return { ids: [], truncated: false };
    const match = grams.map((gram) => `"${gram}"`).join(' OR ');
    const rows = await db.$queryRaw<{ id: string }[]>(
      Prisma.sql`SELECT a.id FROM "ArticleTrigram" f JOIN "Article" a ON a.rowid=f.rowid JOIN "NewsSource" s ON s.id=a."sourceId" WHERE "ArticleTrigram" MATCH ${match} ${filters(input)} ORDER BY bm25("ArticleTrigram"),a."publishedAt" DESC,a.id DESC LIMIT 301`,
    );
    return { ids: rows.slice(0, 300).map((row) => row.id), truncated: rows.length > 300 };
  }
}
class PostgresSearch implements ArticleSearchRepository {
  async search(input: SearchInput) {
    input = { ...input, q: normalizeTitle(input.q) };
    const terms = input.q.match(/[\p{L}\p{N}]+/gu) ?? [];
    if (!terms.length) return { ids: [], total: 0 };
    const expression = terms.map((term) => `'${term}':*`).join(' & ');
    const rows = await db.$queryRaw<{ id: string; total: bigint }[]>(
      Prisma.sql`SELECT a."id",COUNT(*) OVER() AS total FROM "Article" a JOIN "NewsSource" s ON s.id=a."sourceId" WHERE a."searchVector" @@ to_tsquery('simple',${expression}) ${filters(input)} ORDER BY ts_rank(a."searchVector",to_tsquery('simple',${expression})) DESC,a."publishedAt" DESC,a.id DESC LIMIT ${input.limit}`,
    );
    return { ids: rows.map((row) => row.id), total: Number(rows[0]?.total ?? 0) };
  }
  async fuzzy(input: SearchInput) {
    const query = normalizeTitle(input.q);
    if (query.length < 3) return { ids: [], truncated: false };
    const rows = await db.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT set_config('pg_trgm.word_similarity_threshold','0.25',true)`;
      return tx.$queryRaw<{ id: string }[]>(
        Prisma.sql`SELECT a.id FROM "Article" a JOIN "NewsSource" s ON s.id=a."sourceId" WHERE hommik_trigram_fold(a.title) %> hommik_trigram_fold(${query}) ${filters(input)} ORDER BY word_similarity(hommik_trigram_fold(${query}),hommik_trigram_fold(a.title)) DESC,a."publishedAt" DESC,a.id DESC LIMIT 301`,
      );
    });
    return { ids: rows.slice(0, 300).map((row) => row.id), truncated: rows.length > 300 };
  }
}
export async function searchArticles(input: SearchInput, userId?: string) {
  await (await import('../services/flags/index.js')).assertUserFeature('data.news', userId);
  const repository: ArticleSearchRepository = config.DATABASE_URL.startsWith('file:')
    ? new SqliteSearch()
    : new PostgresSearch();
  const result = await repository.search(input);
  const fuzzy = result.total ? null : await repository.fuzzy(input),
    ids = fuzzy?.ids ?? result.ids;
  const rows = await db.article.findMany({
    where: { id: { in: ids } },
    include: { source: true, saved: { where: { userId: userId ?? '' }, select: { userId: true } } },
  });
  const byId = new Map(rows.map((row) => [row.id, row]));
  const selected = fuzzy
    ? rows
        .map((row) => ({ row, score: wordSearchScore(input.q, row.title) }))
        .filter((item) => item.score > 0)
        .sort(
          (a, b) =>
            b.score - a.score ||
            +b.row.publishedAt - +a.row.publishedAt ||
            a.row.id.localeCompare(b.row.id),
        )
        .map((item) => item.row)
    : ids.flatMap((id) => (byId.get(id) ? [byId.get(id)!] : []));
  return {
    items: selected.slice(0, input.limit).map(serializeArticle),
    total: fuzzy ? selected.length : result.total,
    totalExact: !fuzzy?.truncated,
    match: (fuzzy ? (selected.length ? 'fuzzy' : 'none') : result.total ? 'exact' : 'none') as
      | 'exact'
      | 'fuzzy'
      | 'none',
    updatedAt: new Date().toISOString(),
    stale: false,
  };
}
