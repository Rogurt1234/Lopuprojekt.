import cron from 'node-cron';
import { db } from '../db/client.js';
import { config } from '../config.js';
import { logger } from '../logger.js';
import { refreshNews } from '../services/news.js';
import { getElectricity } from '../services/electricity.js';
import { getMarkets } from '../services/markets.js';
import { getCurrency } from '../services/currency.js';
import { DEFAULT_WATCHLIST } from '../db/seed.js';
import { ZONE } from '../lib/time.js';
import { z } from 'zod';
import { setTimeout as delay } from 'node:timers/promises';

async function report(name: string, work: () => Promise<unknown>) {
  try {
    await work();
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
  for (const symbol of symbols) {
    await report(`markets:${symbol}`, () => getMarkets([symbol]));
    if (!/\d[TLR]$/.test(symbol) && (config.FINNHUB_KEY || config.ALPHAVANTAGE_KEY))
      await delay(config.MARKET_MIN_INTERVAL_MS * 2);
  }
}
async function cleanup() {
  await db.session.deleteMany({ where: { expiresAt: { lt: new Date() } } });
  await db.quoteObservation.deleteMany({
    where: { observedAt: { lt: new Date(Date.now() - 30 * 86400_000) } },
  });
}
export async function runJobs() {
  await Promise.allSettled([
    report('news', () => refreshNews()),
    report('electricity', async () => {
      await getElectricity('today');
      await getElectricity('tomorrow');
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
    schedule('*/10 * * * *', 'news', () => refreshNews()),
    schedule('5 * * * *', 'electricity', async () => {
      await getElectricity('today');
      await getElectricity('tomorrow');
    }),
    schedule('*/10 14-16 * * *', 'tomorrow', () => getElectricity('tomorrow'), 'Europe/Berlin'),
    schedule('0 */6 * * *', 'currency', getCurrency),
    schedule('*/5 * * * *', 'markets', refreshWatchlists),
    schedule('15 3 * * *', 'cleanup', cleanup),
  ];
  void runJobs();
  return () => {
    for (const task of tasks) void task.stop();
  };
}
