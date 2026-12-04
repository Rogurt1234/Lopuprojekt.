import { randomBytes } from 'node:crypto';
import { z } from 'zod';
import { db } from '../src/db/client.js';
import raw from '../src/mocks/data/v19-releases.json' with { type: 'json' };
type Invoke = (
  method: string,
  path: string,
  contract?: string,
  body?: unknown,
  status?: number,
  headers?: Record<string, string>,
  note?: string,
) => Promise<unknown>;
export async function auditReleases(
  invoke: Invoke,
  deviceId: string,
  headers: Record<string, string>,
) {
  let id: string | undefined;
  const version = '0.0.0-audit.probe' + randomBytes(8).toString('hex');
  try {
    await invoke('GET', '/releases?channel=stable&limit=20', '/releases');
    const body = await invoke(
      'POST',
      '/admin/releases',
      '/admin/releases',
      { ...raw.input, version, publishedAt: new Date(Date.now() + 86400000).toISOString() },
      201,
      undefined,
      'Future temporary notes only; no public publication, OTA artifact or fleet message.',
    );
    id = z.object({ release: z.object({ id: z.string() }) }).parse(body).release.id;
    await invoke(
      'GET',
      '/devices/' + deviceId + '/releases?version=' + version,
      '/devices/:id/releases',
      undefined,
      200,
      headers,
    );
    const generation = (
      await db.device.findUniqueOrThrow({ where: { id: deviceId }, select: { generation: true } })
    ).generation;
    await invoke(
      'POST',
      '/devices/' + deviceId + '/releases/' + id + '/seen',
      '/devices/:id/releases/:releaseId/seen',
      { version, channel: 'stable' },
      404,
      { ...headers, 'X-Hommik-Generation': String(generation) },
      'Future-note guard; no assertion of visual display. Successful/idempotent acknowledgement is covered on both isolated test databases.',
    );
  } finally {
    await db.release.deleteMany({ where: { origin: 'real', version, channel: 'stable' } });
    await db.apiCache.deleteMany({ where: { key: { startsWith: 'releases:public:real:' } } });
  }
}
