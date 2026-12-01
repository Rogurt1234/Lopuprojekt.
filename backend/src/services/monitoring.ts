import { databaseWrite } from '../db/write.js';
import { db } from '../db/client.js';
import { AppError } from '../lib/errors.js';
import { config } from '../config.js';
import { sourceHealth } from './maps/sources.js';
import { homeHealth } from './home-health.js';
import { calendarHealth } from './calendars/health.js';
import { forecastHealth } from './forecast/manage.js';
import { acquireJobLease, renewJobLease, releaseJobLease } from './job-leases.js';
import { startTimer } from './metrics.js';
const DEFAULT_UPSTREAMS = [
  'calendar.google',
  'calendar.outlook',
  'calendar.ics',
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
const activeJobs = new Set<Promise<unknown>>();
export async function drainJobs() {
  await Promise.allSettled([...activeJobs]);
}
export function monitoredJob<T>(
  name: string,
  work: () => Promise<T>,
  trigger: 'manual' | 'startup' | 'cron' | 'audit' = 'manual',
) {
  const task = runMonitoredJob(name, work, trigger);
  activeJobs.add(task);
  void task.finally(() => activeJobs.delete(task)).catch(() => undefined);
  return task;
}
async function runMonitoredJob<T>(
  name: string,
  work: () => Promise<T>,
  trigger: 'manual' | 'startup' | 'cron' | 'audit' = 'manual',
): Promise<T | undefined> {
  const lease = await acquireJobLease(name);
  if (!lease) {
    await databaseWrite(() =>
      db.jobRun.create({
        data: { name, trigger, status: 'skipped', finishedAt: new Date(), error: 'LEASE_HELD' },
      }),
    );
    return undefined;
  }
  let owned = true;
  const renewal = setInterval(() => {
    void renewJobLease(lease)
      .then((value) => {
        owned = value;
      })
      .catch(() => {
        owned = false;
      });
  }, 30000);
  renewal.unref();
  const stopTimer = startTimer('hommik_job_duration_seconds', { job: name });
  let row: { id: string } | undefined;
  try {
    row = await databaseWrite(() => db.jobRun.create({ data: { name, trigger } }));
    const result = await work();
    if (!owned) throw new AppError(503, 'JOB_LEASE_LOST', 'The job lease was lost.');
    await databaseWrite(() =>
      db.jobRun.update({
        where: { id: row!.id },
        data: { status: 'success', finishedAt: new Date() },
      }),
    );
    return result;
  } catch (error) {
    if (row)
      await databaseWrite(() =>
        db.jobRun.update({
          where: { id: row!.id },
          data: {
            status: 'failed',
            finishedAt: new Date(),
            error: error instanceof AppError ? error.code : 'JOB_FAILED',
          },
        }),
      );
    throw error;
  } finally {
    clearInterval(renewal);
    stopTimer();
    await releaseJobLease(lease).catch(() => undefined);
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
      dataSources: [
        ...(await sourceHealth()),
        ...(await homeHealth()),
        ...(await calendarHealth()),
        ...(await forecastHealth()),
      ],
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
