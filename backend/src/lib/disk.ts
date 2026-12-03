import { statfs } from 'node:fs/promises';
import path from 'node:path';
import { config } from '../config.js';
import { AppError } from './errors.js';

export async function requireImportSpace(minimumBytes = 2 * 1024 ** 3) {
  if (!config.DATABASE_URL.startsWith('file:')) return;
  const stats = await statfs(path.dirname(config.DATABASE_URL.slice(5)));
  if (stats.bavail * stats.bsize < minimumBytes)
    throw new AppError(
      503,
      'DISK_LOW',
      'Bulk import paused: the database volume needs 2 GiB free.',
    );
}
