import { db } from '../db/client.js';
import { config } from '../config.js';
import { AppError } from '../lib/errors.js';
import { demoCatalogueSchema } from '../api/demo-types.js';
export async function demoCatalogue(userId: string) {
  if (!config.DEMO_MODE || !config.MOCK_MODE || config.NODE_ENV === 'production')
    throw new AppError(404, 'NOT_FOUND', 'Not found.');
  const row = await db.apiCache.findUnique({ where: { key: 'demo:catalog:' + userId } });
  const parsed = row?.origin === 'fixture' ? demoCatalogueSchema.safeParse(row.payload) : null;
  if (!parsed?.success || parsed.data.profile.userId !== userId)
    throw new AppError(404, 'NOT_FOUND', 'Not found.');
  return parsed.data;
}
