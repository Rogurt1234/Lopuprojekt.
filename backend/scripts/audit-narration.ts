import { db } from '../src/db/client.js';
import { visibleEventWhere } from '../src/services/admin/curation.js';
import { config } from '../src/config.js';
type Invoke = (
  method: string,
  path: string,
  contract?: string,
  body?: unknown,
  status?: number,
  headers?: Record<string, string>,
  note?: string,
) => Promise<unknown>;
export async function auditNarration(
  invoke: Invoke,
  deviceId: string,
  headers: Record<string, string>,
) {
  const event = await db.worldEvent.findFirst({
      where: {
        ...visibleEventWhere(),
        story: { articles: { some: { origin: config.MOCK_MODE ? 'fixture' : 'real' } } },
      },
      orderBy: { updatedAt: 'desc' },
      select: { id: true },
    }),
    id = event?.id ?? 'audit-missing-narration-event',
    generation = (
      await db.device.findUniqueOrThrow({ where: { id: deviceId }, select: { generation: true } })
    ).generation,
    note =
      'Hosted TTS permission is intentionally absent; validates traceable text/browser fallback without sending news to a restricted provider. Ready WAVs, stale fallback, curation and transfers are exercised on both isolated test databases.';
  await invoke(
    'GET',
    '/events/' + id + '/briefing/audio?lang=et',
    '/events/:id/briefing/audio',
    undefined,
    event ? 200 : 404,
    undefined,
    note,
  );
  await invoke(
    'GET',
    '/me/digest/today/audio?lang=et',
    '/me/digest/today/audio',
    undefined,
    200,
    undefined,
    note,
  );
  await invoke(
    'POST',
    '/devices/' + deviceId + '/narration',
    '/devices/:id/narration',
    { kind: 'digest' },
    200,
    { ...headers, 'X-Hommik-Generation': String(generation) },
    note,
  );
  await invoke(
    'GET',
    '/narration/audio/' + '0'.repeat(64),
    '/narration/audio/:id',
    undefined,
    config.MOCK_MODE ? 404 : 503,
    undefined,
    config.MOCK_MODE
      ? 'An unknown fixture audio id must return NARRATION_NOT_FOUND.'
      : 'Explicit permission/configuration guard, not a fake audio success. Binary success is separately validated with genuine self-authored test-synthesis WAVs.',
  );
}
