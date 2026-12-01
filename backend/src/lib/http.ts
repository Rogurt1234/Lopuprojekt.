import { setTimeout as delay } from 'node:timers/promises';
import { config } from '../config.js';
import { logger } from '../logger.js';
import { recordUpstream } from '../services/monitoring.js';
import { publicFetch } from './public-url.js';

export class UpstreamError extends Error {
  constructor(
    public host: string,
    public status?: number,
  ) {
    super(`Upstream ${host} failed${status ? ` (${status})` : ''}`);
  }
}
async function fetchResource<T extends { length: number }>(
  url: string,
  read: (response: Response) => Promise<T>,
  headers?: Record<string, string>,
): Promise<T> {
  if (config.MOCK_MODE) throw new Error('External requests are disabled in mock mode.');
  const host = new URL(url).host;
  for (let attempt = 0; attempt <= config.HTTP_RETRIES; attempt++) {
    try {
      const response = await publicFetch(url, {
        signal: AbortSignal.timeout(config.HTTP_TIMEOUT_MS),
        headers: { 'User-Agent': 'Hommik/1.0', ...headers },
      });
      if (!response.ok) {
        await response.body?.cancel();
        throw new UpstreamError(host, response.status);
      }
      const body = await read(response);
      if (body.length > 5_000_000) throw new UpstreamError(host);
      await recordUpstream(host, true);
      return body;
    } catch (error) {
      const retryable =
        !(error instanceof UpstreamError) ||
        !error.status ||
        error.status === 429 ||
        error.status >= 500;
      if (!retryable || attempt === config.HTTP_RETRIES) {
        await recordUpstream(host, false);
        logger.warn(
          { host, attempt, status: error instanceof UpstreamError ? error.status : undefined },
          'Upstream request failed',
        );
        throw error instanceof UpstreamError ? error : new UpstreamError(host);
      }
      await delay(250 * 2 ** attempt);
    }
  }
  throw new UpstreamError(host);
}
export function fetchText(url: string, headers?: Record<string, string>) {
  return fetchResource(url, (response) => response.text(), headers);
}
export function fetchBytes(url: string) {
  return fetchResource(url, async (response) => new Uint8Array(await response.arrayBuffer()));
}
export async function fetchJson(url: string, headers?: Record<string, string>): Promise<unknown> {
  return JSON.parse(await fetchText(url, headers)) as unknown;
}
