import { db } from '../db/client.js';
import { DEFAULT_LAYOUT, DEFAULT_WATCHLIST } from '../db/seed.js';
import { preferencesSchema } from '../validation.js';
import { AppError } from '../lib/errors.js';
import { z } from 'zod';

export async function defaultPreferences() {
  const city = await db.city.findUniqueOrThrow({ where: { id: 'tallinn' } });
  const sources = (
    await db.newsSource.findMany({ where: { active: true }, orderBy: { id: 'asc' } })
  ).map((source) => source.id);
  return preferencesSchema.parse({
    city,
    sources,
    topics: [],
    watchlist: DEFAULT_WATCHLIST,
    layout: DEFAULT_LAYOUT,
    language: 'et',
  });
}
export async function getPreferences(userId?: string) {
  const row = userId
    ? await db.preferences.findUnique({ where: { userId }, include: { city: true } })
    : null;
  return row
    ? preferencesSchema.parse({
        city: row.city,
        sources: row.sources,
        topics: row.topics,
        watchlist: row.watchlist,
        layout: row.layout,
        language: row.language,
        readingHistoryEnabled: row.readingHistoryEnabled,
        digestEmailEnabled: row.digestEmailEnabled,
      })
    : defaultPreferences();
}
export async function updatePreferences(
  userId: string,
  patch: Partial<z.infer<typeof preferencesSchema>>,
) {
  const merged = { ...(await getPreferences(userId)), ...patch };
  const city = await db.city.findUnique({ where: { id: merged.city.id } });
  if (
    !city ||
    city.name !== merged.city.name ||
    city.lat !== merged.city.lat ||
    city.lon !== merged.city.lon
  ) {
    throw new AppError(400, 'INVALID_CITY', 'Choose a canonical city from /cities.');
  }
  const count = await db.newsSource.count({ where: { id: { in: merged.sources }, active: true } });
  if (count !== merged.sources.length)
    throw new AppError(400, 'INVALID_SOURCE', 'Choose active sources from /news/sources.');
  const { city: selectedCity, ...values } = merged;
  const data = { ...values, cityId: selectedCity.id };
  await db.preferences.upsert({ where: { userId }, create: { userId, ...data }, update: data });
  if (!merged.readingHistoryEnabled) await db.readingHistory.deleteMany({ where: { userId } });
  return merged;
}
