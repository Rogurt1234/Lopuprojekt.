import { db } from '../src/db/client.js';
import { seed } from '../src/db/seed.js';
import { createApp } from '../src/app.js';
import request from 'supertest';

try {
  await seed();
  const app = createApp();
  for (const path of [
    '/dashboard',
    '/news/sources',
    '/cities',
    '/news?limit=2',
    '/weather?city=tallinn',
    '/electricity?day=today',
    '/electricity?day=tomorrow',
    '/electricity/window?hours=3&day=today',
    '/currency',
    '/markets?symbols=TAL1T,LHV1T,CPA1T',
    '/nameday',
  ]) {
    const result = await request(app).get('/api/v1' + path);
    console.log(
      JSON.stringify({
        path,
        status: result.status,
        keys: Object.keys(result.body as object),
        stale: result.body.stale as unknown,
        error: result.body.error as unknown,
      }),
    );
    if (result.status !== 200) process.exitCode = 1;
  }
} finally {
  await db.$disconnect();
}
