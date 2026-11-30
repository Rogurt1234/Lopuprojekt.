import { createApp } from './app.js';
import { db } from './db/client.js';
import { config } from './config.js';
import { logger } from './logger.js';
import { startJobs, startupComplete } from './jobs/index.js';
import { assertMockLauncher, assertDatabaseMode } from './services/runtime.js';
import { seedGazetteer } from './db/gazetteer.js';
import { backfillGeotags } from './services/geotagging.js';
import { clusterStories } from './services/stories.js';
import { synchronizeEvents } from './services/events.js';
import { liveMarkets } from './services/market-live.js';
import { closeStreams } from './services/stream.js';
import { seedMapReference } from './db/v4-seed.js';
import { startMapJobs } from './jobs/maps.js';

await db.$connect();
assertMockLauncher();
await assertDatabaseMode();
await (await import('./db/energy-seed.js')).seedEnergy();
await (await import('./db/chokepoints.js')).seedChokepoints();
let fixtureTimer: ReturnType<typeof setInterval> | undefined;
if (config.MOCK_MODE) {
  if (!/[\\/](?:mock|demo)\.db$/.test(config.DATABASE_URL))
    throw new Error('Mock server must use its isolated mock.db database.');
  const { seedDemo } = await import('./mocks/demo.js');
  await seedDemo();
  const { loadFixtures } = await import('./mocks/fixtures.js');
  let refreshing = false;
  fixtureTimer = setInterval(() => {
    if (refreshing) return;
    refreshing = true;
    void loadFixtures()
      .catch((error) => logger.error({ err: error }, 'Mock fixture refresh failed'))
      .finally(() => {
        refreshing = false;
      });
  }, 5 * 60_000);
  fixtureTimer.unref();
} else {
  await seedGazetteer();
  await seedMapReference();
  await backfillGeotags();
  await clusterStories();
  await synchronizeEvents({ backfill: true });
}
const server = createApp().listen({ port: config.PORT, host: config.HOST, backlog: 2048 }, () =>
  logger.info(
    { host: config.HOST, port: config.PORT, mock: config.MOCK_MODE },
    'Hommik backend listening',
  ),
);
const stopJobs = startJobs();
const stopMapJobs = startMapJobs();
let closing = false;
if (!config.MOCK_MODE)
  void startupComplete
    .then(() => {
      if (!closing) return liveMarkets.start();
    })
    .catch(() => logger.error({ provider: 'live-markets' }, 'Market streaming could not start'));
function shutdown() {
  if (closing) return;
  closing = true;
  stopJobs();
  stopMapJobs();
  liveMarkets.stop();
  closeStreams();
  if (fixtureTimer) clearInterval(fixtureTimer);
  const timer = setTimeout(() => {
    logger.error('Graceful shutdown timed out');
    process.exit(1);
  }, 10000);
  timer.unref();
  server.close(() => {
    void db.$disconnect().finally(() => {
      clearTimeout(timer);
      process.exit(0);
    });
  });
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
