import { Prisma } from '@prisma/client';
import { config } from '../config.js';
export const databaseTimestamp = (value: Date) =>
  config.DATABASE_URL.startsWith('file:')
    ? Prisma.sql`${+value}`
    : Prisma.sql`(${value.toISOString()}::timestamptz AT TIME ZONE 'UTC')`;
