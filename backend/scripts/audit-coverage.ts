import { db } from '../src/db/client.js';
import { visibleArticleWhere, visibleStoryWhere } from '../src/services/admin/curation.js';
type Invoke = (
  method: string,
  path: string,
  contract?: string,
  body?: unknown,
  status?: number,
  headers?: Record<string, string>,
  note?: string,
) => Promise<unknown>;
export async function auditCoverage(
  invoke: Invoke,
  deviceId: string,
  headers: Record<string, string>,
) {
  const story = await db.story.findFirst({
      where: {
        ...visibleStoryWhere(),
        articles: { some: { origin: 'real', ...visibleArticleWhere() } },
      },
      orderBy: { updatedAt: 'desc' },
      select: { id: true },
    }),
    id = story?.id ?? 'audit-missing-coverage-story',
    generation = (
      await db.device.findUniqueOrThrow({ where: { id: deviceId }, select: { generation: true } })
    ).generation,
    note =
      'Real stored story; canonical outlets, publication/observation times and publisher geography only. No synthetic production articles or external calls.';
  await invoke(
    'GET',
    '/news/stories/' + id + '/coverage',
    '/news/stories/:id/coverage',
    undefined,
    story ? 200 : 404,
    undefined,
    note,
  );
  await invoke(
    'POST',
    '/devices/' + deviceId + '/coverage',
    '/devices/:id/coverage',
    { storyId: id },
    story ? 200 : 404,
    { ...headers, 'X-Hommik-Generation': String(generation) },
    note,
  );
  await invoke('GET', '/reference/coverage-regions');
}
