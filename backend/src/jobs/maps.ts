import cron from 'node-cron';
import { db } from '../db/client.js';
import { databaseWrite } from '../db/write.js';
import { config } from '../config.js';
import { logger } from '../logger.js';
import { monitoredJob } from '../services/monitoring.js';
import { refreshLayer, listLayers } from '../services/maps/layers.js';
import { sourceConfigured } from '../services/maps/sources.js';
import { ais, purgeAis } from '../services/maps/ais.js';
import { evaluateAlertRules } from '../services/alert-rules.js';
import { interconnectors, grid } from '../services/maps/baltic.js';
export async function ingestMapLayers() {
  const layers = [
    'earthquakes',
    'natural',
    'disasters',
    'wildfires',
    'conflict',
    'weather-alerts',
    'news-events',
  ] as const;
  const results = await Promise.allSettled(layers.map((id) => refreshLayer(id)));
  if (results.some((result) => result.status === 'rejected'))
    throw new Error('MAP_INGESTION_FAILED');
  const metadata = await listLayers();
  if (
    metadata.layers.some(
      (layer) =>
        layers.some((id) => id === layer.id) &&
        layer.sourceIds.some(sourceConfigured) &&
        !layer.available,
    )
  )
    throw new Error('MAP_SOURCE_UNAVAILABLE');
}
export async function cleanupMaps() {
  await purgeAis();
  const cutoff = new Date(Date.now() - config.MAP_HISTORY_DAYS * 86400_000);
  await databaseWrite(() =>
    db.$transaction([
      db.geoEvent.deleteMany({
        where: {
          layer: { notIn: ['cables', 'energy', 'ships', 'flights'] },
          fetchedAt: { lt: cutoff },
        },
      }),
      db.gdeltReport.deleteMany({ where: { observedAt: { lt: cutoff } } }),
    ]),
  );
}
export function startMapJobs() {
  if (config.MOCK_MODE || !config.JOBS_ENABLED || !config.MAP_JOBS_ENABLED) return () => {};
  const report = async (
    name: string,
    work: () => Promise<unknown>,
    trigger: 'startup' | 'cron' = 'cron',
  ) => {
    try {
      await monitoredJob(name, work, trigger);
    } catch (error) {
      logger.error({ job: name, err: error }, 'Map job failed');
    }
  };
  const tasks = [
    cron.schedule(
      '0 * * * *',
      () =>
        report('chokepoints', async () => {
          await (await import('../services/maps/chokepoints.js')).observeChokepoints();
        }),
      { noOverlap: true },
    ),
    cron.schedule('* * * * *', () => report('global-flights', () => refreshLayer('flights')), {
      noOverlap: true,
    }),
    cron.schedule('* * * * *', () => report('map-layers', ingestMapLayers), { noOverlap: true }),
    cron.schedule(
      '*/5 * * * *',
      () =>
        report('map-alerts', async () => {
          await Promise.all([interconnectors(), grid()]);
          return evaluateAlertRules();
        }),
      { noOverlap: true },
    ),
    cron.schedule('* * * * *', () => report('map-retention', cleanupMaps), { noOverlap: true }),
  ];
  void report('map-layers', ingestMapLayers, 'startup');
  void ais
    .start()
    .catch((error) => logger.error({ source: 'aisstream', err: error }, 'AIS startup failed'));
  return () => {
    for (const task of tasks) void task.stop();
    ais.stop();
  };
}
