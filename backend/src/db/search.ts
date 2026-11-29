import { Prisma } from '@prisma/client';
import { DateTime } from 'luxon';
import { db } from './client.js';
import { config } from '../config.js';
import { ZONE } from '../lib/time.js';
import { serializeArticle } from '../services/news.js';
import { normalizeTitle } from '../lib/news-normalization.js';
export type SearchInput = { q: string; from?: string; to?: string; source?: string; limit: number };
interface ArticleSearchRepository {
  search(input: SearchInput): Promise<{ ids: string[]; total: number }>;
}
function filters(input: SearchInput) {
  return Prisma.sql`AND s."active" = ${true} ${input.source ? Prisma.sql`AND a."sourceId" = ${input.source}` : Prisma.empty} ${input.from ? Prisma.sql`AND a."publishedAt" >= ${DateTime.fromISO(input.from, { zone: ZONE }).startOf('day').toJSDate()}` : Prisma.empty} ${input.to ? Prisma.sql`AND a."publishedAt" < ${DateTime.fromISO(input.to, { zone: ZONE }).plus({ days: 1 }).startOf('day').toJSDate()}` : Prisma.empty}`;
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
}
class PostgresSearch implements ArticleSearchRepository {
  async search(input: SearchInput) {
    input = { ...input, q: normalizeTitle(input.q) };
    const rows = await db.$queryRaw<{ id: string; total: bigint }[]>(
      Prisma.sql`SELECT a."id",COUNT(*) OVER() AS total FROM "Article" a JOIN "NewsSource" s ON s.id=a."sourceId" WHERE a."searchVector" @@ plainto_tsquery('simple',${input.q}) ${filters(input)} ORDER BY ts_rank(a."searchVector",plainto_tsquery('simple',${input.q})) DESC,a."publishedAt" DESC,a.id DESC LIMIT ${input.limit}`,
    );
    return { ids: rows.map((row) => row.id), total: Number(rows[0]?.total ?? 0) };
  }
}
export async function searchArticles(input: SearchInput, userId?: string) {
  const repository: ArticleSearchRepository = config.DATABASE_URL.startsWith('file:')
    ? new SqliteSearch()
    : new PostgresSearch();
  const result = await repository.search(input);
  const rows = await db.article.findMany({
    where: { id: { in: result.ids } },
    include: { source: true, saved: { where: { userId: userId ?? '' }, select: { userId: true } } },
  });
  const byId = new Map(rows.map((row) => [row.id, row]));
  return {
    items: result.ids.map((id) => serializeArticle(byId.get(id)!)),
    total: result.total,
    updatedAt: new Date().toISOString(),
    stale: false,
  };
}
