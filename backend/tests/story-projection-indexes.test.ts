import { afterAll, expect, it } from 'vitest';
import { config } from '../src/config.js';
import { db } from '../src/db/client.js';

afterAll(() => db.$disconnect());
it('provides the story-join and freshness indexes on the actual database provider', async () => {
  const rows = config.DATABASE_URL.startsWith('file:')
    ? await db.$queryRaw<{ name: string }[]>`PRAGMA index_list("Article")`
    : await db.$queryRaw<
        { name: string }[]
      >`SELECT indexname AS name FROM pg_indexes WHERE schemaname = current_schema() AND tablename = 'Article'`;
  expect(rows.map((row) => row.name)).toEqual(
    expect.arrayContaining([
      'Article_storyId_origin_publishedAt_id_idx',
      'Article_origin_fetchedAt_idx',
    ]),
  );
  if (config.DATABASE_URL.startsWith('file:')) {
    const plan = await db.$queryRaw<{ detail: string }[]>`
      EXPLAIN QUERY PLAN SELECT "id" FROM "Article"
      WHERE "storyId" = ${'projection-plan-regression'} AND "origin" = ${'real'}
    `;
    expect(
      plan.some((row) => row.detail.includes('Article_storyId_origin_publishedAt_id_idx')),
    ).toBe(true);
    expect(plan.some((row) => /SCAN (?:main\.)?Article\b/.test(row.detail))).toBe(false);
  }
});
