import cron from 'node-cron';
import { db } from '../db/client.js';
import { config } from '../config.js';
import { logger } from '../logger.js';
import { refreshNews } from '../services/news.js';
import { getElectricity } from '../services/electricity.js';
import { marketQuotes } from '../services/market-data.js';
import { getCurrency } from '../services/currency.js';
import { DEFAULT_WATCHLIST } from '../db/seed.js';
import { ZONE } from '../lib/time.js';
import { clusterStories } from '../services/stories.js';
import { checkPriceAlerts } from '../services/electricity-tools.js';
import { buildDailyDigests } from '../services/digest.js';
import { z } from 'zod';
import { monitoredJob } from '../services/monitoring.js';

async function report(name: string, work: () => Promise<unknown>) {
  try {
    await monitoredJob(name, work);
  } catch (error) {
    logger.error({ job: name, err: error }, 'Scheduled job failed');
  }
}
async function refreshWatchlists() {
  const preferences = await db.preferences.findMany({ select: { watchlist: true } });
  const symbols = [
    ...new Set([
      ...DEFAULT_WATCHLIST,
      ...preferences.flatMap((row) => z.array(z.string()).parse(row.watchlist)),
    ]),
  ];
  await marketQuotes(symbols);
}
async function cleanup() {
  await db.session.deleteMany({ where: { expiresAt: { lt: new Date() } } });
  await db.quoteObservation.deleteMany({
    where: { observedAt: { lt: new Date(Date.now() - 30 * 86400_000) } },
  });
}
export async function runJobs() {
  await Promise.allSettled([
    report('news', async () => {
      await refreshNews();
      await clusterStories();
    }),
    report('electricity', async () => {
      await getElectricity('today');
      await getElectricity('tomorrow');
      await checkPriceAlerts();
    }),
    report('currency', getCurrency),
    report('markets', refreshWatchlists),
    report('cleanup', cleanup),
  ]);
}
export function startJobs() {
  if (config.MOCK_MODE || !config.JOBS_ENABLED) return () => {};
  const schedule = (
    expression: string,
    name: string,
    work: () => Promise<unknown>,
    timezone = ZONE,
  ) => cron.schedule(expression, () => report(name, work), { timezone, noOverlap: true });
  const tasks = [
    schedule('*/10 * * * *', 'news', async () => {
      await refreshNews();
      await clusterStories();
    }),
    schedule('5 * * * *', 'electricity', async () => {
      await getElectricity('today');
      await getElectricity('tomorrow');
      await checkPriceAlerts();
    }),
    schedule(
      '*/10 14-16 * * *',
      'tomorrow',
      async () => {
        await getElectricity('tomorrow');
        await checkPriceAlerts();
      },
      'Europe/Berlin',
    ),
    schedule('0 */6 * * *', 'currency', getCurrency),
    schedule('*/5 * * * *', 'markets', refreshWatchlists),
    schedule('15 3 * * *', 'cleanup', cleanup),
  ];
  tasks.push(schedule(`0 ${config.DIGEST_HOUR} * * *`, 'digests', buildDailyDigests));
  void runJobs();
  return () => {
    for (const task of tasks) void task.stop();
  };
}
