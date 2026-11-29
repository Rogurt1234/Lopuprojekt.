import { setTimeout as delay } from 'node:timers/promises';
import { config } from '../config.js';
import { logger } from '../logger.js';

export class UpstreamError extends Error {
  constructor(
    public host: string,
    public status?: number,
  ) {
    super(`Upstream ${host} failed${status ? ` (${status})` : ''}`);
  }
}
export async function fetchText(url: string, headers?: Record<string, string>): Promise<string> {
  if (config.MOCK_MODE) throw new Error('External requests are disabled in mock mode.');
  const host = new URL(url).host;
  for (let attempt = 0; attempt <= config.HTTP_RETRIES; attempt++) {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(config.HTTP_TIMEOUT_MS),
        headers: { 'User-Agent': 'Hommik/1.0', ...headers },
      });
      if (!response.ok) {
        await response.body?.cancel();
        throw new UpstreamError(host, response.status);
      }
      const body = await response.text();
      if (body.length > 5_000_000) throw new UpstreamError(host);
      return body;
    } catch (error) {
      const retryable =
        !(error instanceof UpstreamError) ||
        !error.status ||
        error.status === 429 ||
        error.status >= 500;
      if (!retryable || attempt === config.HTTP_RETRIES) {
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
export async function fetchJson(url: string, headers?: Record<string, string>): Promise<unknown> {
  return JSON.parse(await fetchText(url, headers)) as unknown;
}
