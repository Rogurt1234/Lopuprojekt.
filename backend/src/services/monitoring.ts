import { databaseWrite } from '../db/write.js';
import { db } from '../db/client.js';
import { AppError } from '../lib/errors.js';
import { config } from '../config.js';
import { sourceHealth } from './maps/sources.js';
const DEFAULT_UPSTREAMS = [
  'api.open-meteo.com',
  'air-quality-api.open-meteo.com',
  'dashboard.elering.ee',
  'api.frankfurter.dev',
  'query1.finance.yahoo.com',
  'api.coingecko.com',
  'nasdaqbaltic.com',
  'transport.tallinn.ee',
  'www.ilmateenistus.ee',
  'news.err.ee',
  'www.err.ee',
  'www.postimees.ee',
  'api.delfi.ee',
  'feeds.bbci.co.uk',
  'www.theguardian.com',
  'www.aljazeera.com',
  'rss.dw.com',
  'www.france24.com',
  'feeds.npr.org',
  'feeds.arstechnica.com',
  'www.theverge.com',
];
export async function recordUpstream(name: string, success: boolean) {
  try {
    await databaseWrite(() =>
      db.upstreamStatus.upsert({
        where: { name },
        create: {
          name,
          status: success ? 'ok' : 'stale',
          checkedAt: new Date(),
          lastSuccessAt: success ? new Date() : null,
        },
        update: {
          status: success ? 'ok' : 'stale',
          checkedAt: new Date(),
          ...(success ? { lastSuccessAt: new Date() } : {}),
        },
      }),
    );
  } catch {
    /* Monitoring must not replace the original data/error. */
  }
}
export async function monitoredJob<T>(
  name: string,
  work: () => Promise<T>,
  trigger: 'manual' | 'startup' | 'cron' | 'audit' = 'manual',
): Promise<T> {
  const row = await databaseWrite(() => db.jobRun.create({ data: { name, trigger } }));
  try {
    const result = await work();
    await databaseWrite(() =>
      db.jobRun.update({
        where: { id: row.id },
        data: { status: 'success', finishedAt: new Date() },
      }),
    );
    return result;
  } catch (error) {
    await databaseWrite(() =>
      db.jobRun.update({
        where: { id: row.id },
        data: {
          status: 'failed',
          finishedAt: new Date(),
          error: error instanceof AppError ? error.code : 'JOB_FAILED',
        },
      }),
    );
    throw error;
  }
}
export async function healthStatus() {
  try {
    await db.$queryRaw`SELECT 1`;
    const [rows, lastJob] = await Promise.all([
      db.upstreamStatus.findMany(),
      db.jobRun.findFirst({ where: { status: 'success' }, orderBy: { finishedAt: 'desc' } }),
    ]);
    const names = [...new Set([...DEFAULT_UPSTREAMS, ...rows.map((row) => row.name)])];
    const upstreams = names.map((name) => {
      const row = rows.find((item) => item.name === name);
      const status: 'ok' | 'stale' | 'unknown' = !row
        ? 'unknown'
        : row.status !== 'ok' ||
            !row.lastSuccessAt ||
            row.lastSuccessAt.getTime() < Date.now() - 24 * 3600_000
          ? 'stale'
          : 'ok';
      return { name, status, lastSuccessAt: row?.lastSuccessAt?.toISOString() ?? null };
    });
    return {
      dataSources: await sourceHealth(),
      mode: config.MOCK_MODE ? ('mock' as const) : ('real' as const),
      jobsEnabled: config.JOBS_ENABLED && !config.MOCK_MODE,
      status: upstreams.every((item) => item.status === 'ok')
        ? ('ok' as const)
        : ('degraded' as const),
      database: 'ok' as const,
      upstreams,
      lastSuccessfulJobAt: lastJob?.finishedAt?.toISOString() ?? null,
    };
  } catch {
    return {
      dataSources: [],
      mode: config.MOCK_MODE ? ('mock' as const) : ('real' as const),
      jobsEnabled: config.JOBS_ENABLED && !config.MOCK_MODE,
      status: 'degraded' as const,
      database: 'error' as const,
      upstreams: [],
      lastSuccessfulJobAt: null,
    };
  }
}
