import { Prisma } from '@prisma/client';
import { db } from '../../db/client.js';
import { config } from '../../config.js';
const databaseDate = (value: Date) =>
  config.DATABASE_URL.startsWith('file:')
    ? Prisma.sql`${+value}`
    : Prisma.sql`(${value.toISOString()}::timestamptz AT TIME ZONE 'UTC')`;
function countryClause(table: 'Article' | 'WorldEvent', iso2: string) {
  const column = Prisma.raw(`"${table}"."countries"`);
  return config.DATABASE_URL.startsWith('file:')
    ? Prisma.sql`EXISTS (SELECT 1 FROM json_each(${column}) tag WHERE json_extract(tag.value,'$.iso2')=${iso2})`
    : Prisma.sql`${column} @> ${JSON.stringify([{ iso2 }])}::jsonb`;
}
export async function countryEventIds(
  iso2: string,
  input: { from?: Date; to?: Date; since?: Date; limit: number; order: 'importance' | 'time' },
) {
  const clauses = [
    countryClause('WorldEvent', iso2),
    ...(input.from ? [Prisma.sql`"startedAt">=${databaseDate(input.from)}`] : []),
    ...(input.to ? [Prisma.sql`"startedAt"<${databaseDate(input.to)}`] : []),
    ...(input.since ? [Prisma.sql`"updatedAt">=${databaseDate(input.since)}`] : []),
  ];
  const order =
    input.order === 'importance'
      ? Prisma.sql`"importance" DESC,"updatedAt" DESC,"id" DESC`
      : Prisma.sql`"startedAt" DESC,"id" DESC`;
  return db.$queryRaw<{ id: string }[]>(
    Prisma.sql`SELECT "id" FROM "WorldEvent" WHERE ${Prisma.join(clauses, ' AND ')} ORDER BY ${order} LIMIT ${input.limit}`,
  );
}
export async function countryArticleIds(iso2: string, from: Date, to: Date, limit: number) {
  return db.$queryRaw<{ id: string }[]>(
    Prisma.sql`SELECT "id" FROM "Article" WHERE ${countryClause('Article', iso2)} AND "publishedAt">=${databaseDate(from)} AND "publishedAt"<${databaseDate(to)} ORDER BY "publishedAt" DESC,"id" DESC LIMIT ${limit}`,
  );
}
