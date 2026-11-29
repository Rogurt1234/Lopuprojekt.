import { config } from '../config.js';
import { db } from '../db/client.js';
export function assertMockLauncher(
  lifecycle = process.env.npm_lifecycle_event,
  args = process.argv,
) {
  if (config.MOCK_MODE && (lifecycle !== 'dev:mock' || !args.includes('--mock')))
    throw new Error('Fixture serving is allowed only through npm run dev:mock.');
}
export async function assertDatabaseMode() {
  if (config.MOCK_MODE) return;
  const [marker, article, cache] = await Promise.all([
    db.apiCache.findUnique({ where: { key: 'system:fixtures' } }),
    db.article.findFirst({
      where: { OR: [{ origin: 'fixture' }, { id: { startsWith: 'fixture-' } }] },
      select: { id: true },
    }),
    db.apiCache.findFirst({ where: { origin: 'fixture' }, select: { key: true } }),
  ]);
  if (marker || article || cache)
    throw new Error('Refusing fixture-backed data in a real server. Use a clean live database.');
}
