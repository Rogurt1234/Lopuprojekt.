import { runJobs } from './index.js';
import { db } from '../db/client.js';
try {
  await runJobs();
} finally {
  await db.$disconnect();
}
