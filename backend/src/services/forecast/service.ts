import { z } from 'zod';
import { setTimeout as delay } from 'node:timers/promises';
import { config } from '../../config.js';
import { withCircuit } from '../../lib/circuit.js';
import { readLimited } from '../../lib/public-url.js';
import { AppError } from '../../lib/errors.js';
import { recordUpstream } from '../monitoring.js';
export const forecastServiceConfigured = () =>
  config.FORECAST_ENABLED && config.FORECAST_SERVICE_TOKEN.length >= 32;
export async function forecastService<T>(
  route: string,
  parse: (value: unknown) => T,
  body?: object,
): Promise<T> {
  await (await import('../flags/index.js')).assertFeatureRule('integration.forecast');
  if (config.MOCK_MODE || !forecastServiceConfigured())
    throw new AppError(
      503,
      'FORECAST_SERVICE_UNAVAILABLE',
      'The forecast service is not configured.',
    );
  if (!/^\/(?:plan|predict|train|accuracy|models\/activate|training\/[a-f0-9]{32})$/.test(route))
    throw new Error('Invalid internal forecast route');
  const url = new URL(route, config.FORECAST_SERVICE_URL);
  for (let attempt = 0; attempt < 2; attempt++)
    try {
      return await withCircuit(url.href, async () => {
        const response = await fetch(url, {
          method: body ? 'POST' : 'GET',
          headers: {
            Authorization: 'Bearer ' + config.FORECAST_SERVICE_TOKEN,
            'Content-Type': 'application/json',
          },
          ...(body ? { body: JSON.stringify(body) } : {}),
          redirect: 'error',
          signal: AbortSignal.timeout(config.FORECAST_HTTP_TIMEOUT_MS),
        });
        if (!response.ok) {
          await response.body?.cancel();
          throw new Error('FORECAST_HTTP_' + response.status);
        }
        const value: unknown = JSON.parse(
          Buffer.from(await readLimited(response, 2_000_000)).toString('utf8'),
        );
        const result = parse(value);
        await recordUpstream('forecast.service', true);
        return result;
      });
    } catch (error) {
      if (attempt === 1 || (error instanceof Error && /HTTP_4/.test(error.message))) {
        await recordUpstream('forecast.service', false);
        throw new AppError(
          503,
          'FORECAST_SERVICE_UNAVAILABLE',
          'The forecast service is temporarily unavailable.',
        );
      }
      await delay(500);
    }
  throw new AppError(
    503,
    'FORECAST_SERVICE_UNAVAILABLE',
    'The forecast service is temporarily unavailable.',
  );
}
export const trainingReply = z.object({
  jobId: z.string().regex(/^[a-f0-9]{32}$/),
  status: z.literal('queued'),
});
