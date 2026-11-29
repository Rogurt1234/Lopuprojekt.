import { Prisma } from '@prisma/client';
import { db } from '../db/client.js';
import { localDate } from '../lib/time.js';
import { getPreferences } from './preferences.js';
import { getStories } from './stories.js';
import { getWeather } from './weather.js';
import { getElectricity } from './electricity.js';
import { dailyPortfolioChange } from './portfolio.js';
import { sendDigestEmail } from './delivery.js';
import { singleFlight } from './cache.js';
import { geotagArticle } from './geotagging.js';
export async function upgradeDigestArticles(value: Prisma.JsonValue): Promise<Prisma.JsonValue> {
  if (Array.isArray(value)) return Promise.all(value.map(upgradeDigestArticles));
  if (value && typeof value === 'object') {
    if (
      typeof value.title === 'string' &&
      typeof value.summary === 'string' &&
      typeof value.source === 'string' &&
      typeof value.publishedAt === 'string' &&
      (!('countries' in value) || !('location' in value))
    )
      return { ...value, ...(await geotagArticle(value.title, value.summary)) };
    const entries = await Promise.all(
      Object.entries(value).map(
        async ([key, item]) => [key, await upgradeDigestArticles(item ?? null)] as const,
      ),
    );
    return Object.fromEntries(entries);
  }
  return value;
}
export async function dailyDigest(userId: string) {
  const date = localDate();
  return singleFlight(`digest:${userId}:${date}`, async () => {
    let digest = await db.digest.findUnique({ where: { userId_date: { userId, date } } });
    if (!digest) {
      const preferences = await getPreferences(userId),
        results = await Promise.allSettled([
          getStories(5, undefined, userId),
          getWeather(preferences.city, preferences.language),
          getElectricity('today'),
          dailyPortfolioChange(userId),
        ]);
      const [stories, weather, electricity, holdings] = results,
        unavailable = results.flatMap((result, index) =>
          result.status === 'rejected' || result.value.stale
            ? [['stories', 'weather', 'electricity', 'portfolio'][index]!]
            : [],
        );
      const content = {
        stories: stories.status === 'fulfilled' ? stories.value.stories : [],
        weather: weather.status === 'fulfilled' ? weather.value : null,
        electricity: electricity.status === 'fulfilled' ? electricity.value.cheapestWindow : null,
        portfolioChangeEur: holdings.status === 'fulfilled' ? holdings.value.changeEur : null,
        unavailable,
      };
      digest = await db.digest.upsert({
        where: { userId_date: { userId, date } },
        create: {
          userId,
          date,
          content: JSON.parse(JSON.stringify(content)) as Prisma.InputJsonValue,
        },
        update: {},
      });
    }
    const content = await upgradeDigestArticles(digest.content);
    return {
      date,
      content,
      createdAt: digest.createdAt.toISOString(),
      updatedAt: digest.createdAt.toISOString(),
      stale:
        typeof content === 'object' &&
        content !== null &&
        !Array.isArray(content) &&
        Array.isArray(content.unavailable) &&
        content.unavailable.length > 0,
    };
  });
}
export async function buildDailyDigests() {
  const users = await db.user.findMany({ include: { preferences: true } });
  for (const user of users) {
    const result = await dailyDigest(user.id),
      row = await db.digest.findUniqueOrThrow({
        where: { userId_date: { userId: user.id, date: result.date } },
      });
    if (user.preferences?.digestEmailEnabled && !row.emailedAt) {
      const sent = await sendDigestEmail(
        user.email,
        `Hommik · ${result.date}`,
        JSON.stringify(result.content, null, 2),
      );
      if (sent) await db.digest.update({ where: { id: row.id }, data: { emailedAt: new Date() } });
    }
  }
}
