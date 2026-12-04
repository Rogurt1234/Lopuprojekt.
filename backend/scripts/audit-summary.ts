import { db } from '../src/db/client.js';
import { visibleArticleWhere, visibleStoryWhere } from '../src/services/admin/curation.js';
import { buildStorySummary } from '../src/services/story-summary/extract.js';
type Invoke = (
  method: string,
  path: string,
  contract?: string,
  body?: unknown,
  status?: number,
  headers?: Record<string, string>,
  note?: string,
) => Promise<unknown>;
export async function auditStorySummary(
  invoke: Invoke,
  deviceId: string,
  headers: Record<string, string>,
) {
  const stories = await db.story.findMany({
    where: {
      ...visibleStoryWhere(),
      articles: { some: { origin: 'real', ...visibleArticleWhere() } },
    },
    orderBy: { updatedAt: 'desc' },
    take: 100,
    select: {
      id: true,
      articles: {
        where: { origin: 'real', ...visibleArticleWhere() },
        take: 100,
        orderBy: { publishedAt: 'desc' },
        select: {
          id: true,
          sourceId: true,
          title: true,
          summary: true,
          url: true,
          publishedAt: true,
          source: { select: { name: true, language: true } },
        },
      },
    },
  });
  const story =
      stories.find((row) => buildStorySummary(row.id, row.articles).data.available) ?? stories[0],
    id = story?.id ?? 'audit-missing-summary-story',
    generation = (
      await db.device.findUniqueOrThrow({ where: { id: deviceId }, select: { generation: true } })
    ).generation,
    note =
      'Actual stored RSS sentences only. Selection retains source ids/URLs/UTF-16 offsets; no generated text, synthetic production story or external provider. Explicit insufficient-text states are valid.';
  await invoke(
    'GET',
    '/news/stories/' + id + '/summary',
    '/news/stories/:id/summary',
    undefined,
    story ? 200 : 404,
    undefined,
    note,
  );
  await invoke(
    'POST',
    '/devices/' + deviceId + '/story-summary',
    '/devices/:id/story-summary',
    { storyId: id },
    story ? 200 : 404,
    { ...headers, 'X-Hommik-Generation': String(generation) },
    note,
  );
}
