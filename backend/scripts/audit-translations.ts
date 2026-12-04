import { db } from '../src/db/client.js';
type Invoke = (
  method: string,
  path: string,
  contract?: string,
  body?: unknown,
  status?: number,
  headers?: Record<string, string>,
  note?: string,
) => Promise<unknown>;
export async function auditTranslations(
  invoke: Invoke,
  deviceId: string,
  headers: Record<string, string>,
) {
  const article = await db.article.findFirst({
    where: {
      origin: 'real',
      source: { language: 'et' },
      NOT: { story: { is: { curation: { is: { mode: 'hide', expiresAt: { gt: new Date() } } } } } },
    },
    orderBy: { publishedAt: 'desc' },
    select: { id: true },
  });
  const id = article?.id ?? 'audit-missing-translation-article',
    input = { articleIds: [id], language: 'et' },
    generation = (
      await db.device.findUniqueOrThrow({ where: { id: deviceId }, select: { generation: true } })
    ).generation;
  const note =
    'Real stored Estonian article, same-language response; no outbound translation or synthetic production article. Hosted et/ru scalar and batch calls were separately verified with self-authored text; model/cache/races are integration-tested on both databases.';
  await invoke(
    'GET',
    '/news/' + id + '/translation?language=et',
    '/news/:id/translation',
    undefined,
    article ? 200 : 404,
    undefined,
    note,
  );
  await invoke('POST', '/news/translations', '/news/translations', input, 200, undefined, note);
  await invoke(
    'POST',
    '/devices/' + deviceId + '/translations',
    '/devices/:id/translations',
    input,
    200,
    { ...headers, 'X-Hommik-Generation': String(generation) },
    note,
  );
}
