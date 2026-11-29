import { createApp } from './app.js';
import { db } from './db/client.js';
import { config } from './config.js';
import { logger } from './logger.js';
import { startJobs } from './jobs/index.js';

await db.$connect();
if (!config.MOCK_MODE && (await db.apiCache.findUnique({ where: { key: 'system:fixtures' } })))
  throw new Error('This database contains fixtures. Start it only in explicit mock mode.');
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
}
const server = createApp().listen(config.PORT, config.HOST, () =>
  logger.info(
    { host: config.HOST, port: config.PORT, mock: config.MOCK_MODE },
    'Hommik backend listening',
  ),
);
const stopJobs = startJobs();
let closing = false;
function shutdown() {
  if (closing) return;
  closing = true;
  stopJobs();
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
