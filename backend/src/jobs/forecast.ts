import cron from 'node-cron';
import { DateTime } from 'luxon';
import { config } from '../config.js';
import { logger } from '../logger.js';
import { monitoredJob } from '../services/monitoring.js';
import { collectForecastData } from '../services/forecast/collection.js';
import { collectWeatherRun } from '../services/forecast/collectors.js';
import { refreshForecastSnapshot, retrainForecast } from '../services/forecast/refresh.js';
import { forecastServiceConfigured } from '../services/forecast/service.js';
import { evaluateForecastChanges } from '../services/forecast/notifications.js';
import { db } from '../db/client.js';
import { databaseWrite } from '../db/write.js';
export async function forecastRetention() {
  const now = DateTime.utc();
  await databaseWrite(() =>
    db.$transaction([
      db.forecastSnapshot.deleteMany({
        where: { generatedAt: { lt: now.minus({ days: 30 }).toJSDate() } },
      }),
      db.forecastNoticeState.deleteMany({
        where: { date: { lt: now.minus({ days: 90 }).toISODate()! } },
      }),
      db.forecastRun.deleteMany({
        where: { finishedAt: { lt: now.minus({ days: 90 }).toJSDate() } },
      }),
    ]),
  );
}
export async function dailyForecastCollection() {
  if (config.MOCK_MODE || !config.FORECAST_ENABLED) return;
  const today = DateTime.utc().startOf('day');
  const results = [
    await collectForecastData({
      from: today.minus({ days: 3 }).toJSDate(),
      to: today.plus({ days: 2 }).toJSDate(),
      kinds: ['prices', 'calendar', 'entsoe'],
    }),
    await collectForecastData({
      from: today.minus({ days: 3 }).toJSDate(),
      to: today.toJSDate(),
      kinds: ['system', 'capacity', 'fingrid'],
    }),
    await collectForecastData({
      from: today.minus({ days: 14 }).toJSDate(),
      to: today.minus({ days: 7 }).toJSDate(),
      kinds: ['weather'],
    }),
  ];
  if (results.some((result) => result.failures.length))
    throw new Error('FORECAST_COLLECTION_PARTIAL');
  await collectWeatherRun(today.toJSDate());
}
export function startForecastJobs() {
  if (!config.JOBS_ENABLED || config.MOCK_MODE || !config.FORECAST_ENABLED) return () => {};
  const tasks = [
    cron.schedule(
      '0 9 * * *',
      () => {
        void monitoredJob('forecast-collection', dailyForecastCollection, 'cron').catch((error) =>
          logger.error({ err: error }, 'Daily forecast collection failed'),
        );
      },
      { timezone: 'UTC', noOverlap: true },
    ),
    cron.schedule(
      '*/5 * * * *',
      () => {
        void monitoredJob('forecast-changes', evaluateForecastChanges, 'cron').catch((error) =>
          logger.error({ err: error }, 'Forecast change job failed'),
        );
      },
      { timezone: 'UTC', noOverlap: true },
    ),
    cron.schedule(
      '45 3 * * *',
      () => {
        void monitoredJob('forecast-retention', forecastRetention, 'cron').catch((error) =>
          logger.error({ err: error }, 'Forecast retention failed'),
        );
      },
      { timezone: 'UTC', noOverlap: true },
    ),
  ];
  if (forecastServiceConfigured())
    tasks.push(
      cron.schedule(
        '5 * * * *',
        () => {
          void monitoredJob('forecast-refresh', () => refreshForecastSnapshot(), 'cron').catch(
            (error) => logger.error({ err: error }, 'Forecast refresh failed'),
          );
        },
        { timezone: 'UTC', noOverlap: true },
      ),
      cron.schedule(
        '0 3 * * 0',
        () => {
          void monitoredJob('forecast-train', retrainForecast, 'cron').catch((error) =>
            logger.error({ err: error }, 'Forecast retraining failed'),
          );
        },
        { timezone: 'UTC', noOverlap: true },
      ),
    );
  return () => {
    for (const task of tasks) void task.stop();
  };
}
