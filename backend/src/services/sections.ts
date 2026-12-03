import { AppError } from '../lib/errors.js';
import { within } from '../lib/deadline.js';
import { logger } from '../logger.js';
import { sectionSchema, type Section } from '../api/availability.js';
export async function settleSections<K extends string>(
  loaders: Record<K, () => Promise<unknown>>,
  timeoutMs = 2500,
): Promise<Record<K, Section>> {
  const keys = Object.keys(loaders) as K[];
  const results = await Promise.allSettled(
    keys.map((key) =>
      within(Promise.resolve().then(loaders[key]), timeoutMs).then((value) => {
        const data: unknown = JSON.parse(JSON.stringify(value ?? null));
        const stale = Boolean(data && typeof data === 'object' && 'stale' in data && data.stale);
        return sectionSchema.parse({ status: stale ? 'stale' : 'ok', data });
      }),
    ),
  );
  return Object.fromEntries(
    results.map((result, index) => {
      let section: Section;
      if (result.status === 'fulfilled') {
        section = result.value;
      } else {
        logger.warn({ err: result.reason, section: keys[index] }, 'Aggregate section unavailable');
        section = {
          status: 'error',
          error: {
            code: result.reason instanceof AppError ? result.reason.code : 'UPSTREAM_UNAVAILABLE',
            message:
              result.reason instanceof AppError
                ? result.reason.message
                : 'Section temporarily unavailable.',
          },
        };
      }
      return [keys[index], section];
    }),
  ) as Record<K, Section>;
}
