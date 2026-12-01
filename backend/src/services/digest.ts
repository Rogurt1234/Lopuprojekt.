import { Prisma } from '@prisma/client';
import { db } from '../db/client.js';
import { getPreferences } from './preferences.js';
import { getStories } from './stories.js';
import { getWeather } from './weather.js';
import { getElectricity } from './electricity.js';
import { dailyPortfolioChange } from './portfolio.js';
import { sendEmail, deliverNotification } from './delivery.js';
import { databaseWrite } from '../db/write.js';
import { singleFlight } from './cache.js';
import { geotagArticle } from './geotagging.js';
import { DateTime } from 'luxon';
import { marketPolicyId, marketSafeDigest } from './market-policy.js';
import { upgradeCachedArticles } from '../lib/cached-articles.js';
async function hydrateDigestLocations(value: Prisma.JsonValue): Promise<Prisma.JsonValue> {
  if (Array.isArray(value)) return Promise.all(value.map(hydrateDigestLocations));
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
        async ([key, item]) => [key, await hydrateDigestLocations(item ?? null)] as const,
      ),
    );
    return Object.fromEntries(entries);
  }
  return value;
}
export async function upgradeDigestArticles(value: Prisma.JsonValue): Promise<Prisma.JsonValue> {
  return upgradeCachedArticles(await hydrateDigestLocations(value));
}
export async function dailyDigest(userId: string) {
  const date = DateTime.now()
    .setZone((await getPreferences(userId)).location.timezone)
    .toISODate()!;
  return singleFlight(`digest:${userId}:${date}`, async () => {
    let digest = await db.digest.findUnique({ where: { userId_date: { userId, date } } });
    if (!digest) {
      const preferences = await getPreferences(userId),
        results = await Promise.allSettled([
          getStories(5, undefined, userId),
          getWeather(preferences.city, preferences.language),
          getElectricity('today', userId),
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
          marketPolicy: marketPolicyId(),
          content: JSON.parse(JSON.stringify(content)) as Prisma.InputJsonValue,
        },
        update: {},
      });
    }
    const content = await upgradeDigestArticles(
      marketSafeDigest(digest.content, digest.marketPolicy),
    );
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
    const preferences = await getPreferences(user.id),
      schedule = preferences.notifications.digest;
    if (
      !schedule.enabled ||
      DateTime.now().setZone(preferences.location.timezone).toFormat('HH:mm') !== schedule.time
    )
      continue;
    const result = await dailyDigest(user.id),
      row = await db.digest.findUniqueOrThrow({
        where: { userId_date: { userId: user.id, date: result.date } },
      });
    if (schedule.channel === 'email' && user.emailVerified && !row.emailedAt) {
      const sent = await sendEmail(
        user.email,
        `Hommik · ${result.date}`,
        JSON.stringify(result.content, null, 2),
      );
      if (sent) await db.digest.update({ where: { id: row.id }, data: { emailedAt: new Date() } });
    }
    if (schedule.channel !== 'email') {
      const notification = await databaseWrite(() =>
        db.$transaction(async (tx) => {
          const id = 'digest:' + row.id;
          if (await tx.notification.findUnique({ where: { id } })) return null;
          return tx.notification.create({
            data: {
              id,
              userId: user.id,
              type: 'digest',
              deliveryDate: result.date,
              title:
                preferences.language === 'et'
                  ? 'Sinu hommikukokkuvõte on valmis'
                  : 'Your morning briefing is ready',
              body: result.date,
              data: { date: result.date },
            },
          });
        }),
      );
      if (notification) {
        if (schedule.channel === 'push') await deliverNotification(notification);
        else await (await import('./notifications.js')).publishUnread(user.id);
      }
    }
  }
}
