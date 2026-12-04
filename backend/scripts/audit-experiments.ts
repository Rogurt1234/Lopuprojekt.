import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { db } from '../src/db/client.js';
import fixture from '../src/mocks/data/v18-experiments.json' with { type: 'json' };
type Invoke = (
  method: string,
  path: string,
  contract?: string,
  body?: unknown,
  status?: number,
  headers?: Record<string, string>,
  note?: string,
) => Promise<unknown>;
export async function auditExperiments(
  invoke: Invoke,
  deviceId: string,
  headers: Record<string, string>,
) {
  let id: string | undefined;
  const key = 'audit-' + randomUUID();
  try {
    await invoke('GET', '/admin/experiments');
    const created = await invoke(
      'POST',
      '/admin/experiments',
      '/admin/experiments',
      {
        ...fixture.input,
        key,
        startsAt: new Date().toISOString(),
        endsAt: new Date(Date.now() + 86400000).toISOString(),
      },
      201,
      undefined,
      'Temporary draft only; no real experiment is launched.',
    );
    id = z.object({ experiment: z.object({ id: z.string() }) }).parse(created).experiment.id;
    await invoke('PATCH', '/admin/experiments/' + id, '/admin/experiments/:id', {
      status: 'completed',
      expectedRevision: 1,
    });
    await invoke('GET', '/admin/experiments/' + id + '/results', '/admin/experiments/:id/results');
    await invoke('GET', '/me/experiments');
    await invoke(
      'POST',
      '/me/experiments/' + id + '/events',
      '/me/experiments/:id/events',
      { day: new Date().toISOString().slice(0, 10), kind: 'exposure' },
      202,
      undefined,
      'Consent off; validated ignored receipt, no production counting.',
    );
    await invoke(
      'GET',
      '/devices/' + deviceId + '/experiments',
      '/devices/:id/experiments',
      undefined,
      200,
      headers,
    );
    const generation = (
      await db.device.findUniqueOrThrow({ where: { id: deviceId }, select: { generation: true } })
    ).generation;
    await invoke(
      'POST',
      '/devices/' + deviceId + '/experiments/' + id + '/events',
      '/devices/:id/experiments/:experimentId/events',
      { day: new Date().toISOString().slice(0, 10), kind: 'exposure' },
      202,
      { ...headers, 'X-Hommik-Generation': String(generation) },
      'Virtual display, consent off; no production exposure.',
    );
  } finally {
    if (id) {
      await db.apiCache.deleteMany({
        where: { key: { startsWith: 'experiments:results:real:' + id + ':' } },
      });
    }
    await db.experiment.deleteMany({ where: { origin: 'real', key } });
  }
}
