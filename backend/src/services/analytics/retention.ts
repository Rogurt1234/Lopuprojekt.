import { DateTime } from 'luxon';
import { db } from '../../db/client.js';
import { databaseWrite } from '../../db/write.js';
import { analyticsPolicy } from './policy.js';
export async function analyticsRetention(now = new Date()) {
  const cutoff = DateTime.fromJSDate(now, { zone: analyticsPolicy.timezone })
    .minus({ months: analyticsPolicy.retentionMonths })
    .toISODate()!;
  return databaseWrite(() =>
    db.$transaction(async (tx) => {
      const counters = await tx.analyticsCounter.deleteMany({ where: { day: { lt: cutoff } } });
      const batches = await tx.analyticsBatch.deleteMany({ where: { expiresAt: { lte: now } } });
      if (counters.count)
        await tx.apiCache.deleteMany({ where: { key: { startsWith: 'analytics:trends:' } } });
      return { counters: counters.count, batches: batches.count };
    }),
  );
}
