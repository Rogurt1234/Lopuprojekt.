import { db, prepareSqliteDatabase } from '../src/db/client.js';
try {
  await prepareSqliteDatabase();
} finally {
  await db.$disconnect();
}
