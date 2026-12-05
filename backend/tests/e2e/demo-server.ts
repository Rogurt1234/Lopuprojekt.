import { createServer } from 'node:http';
import { once } from 'node:events';
import { createApp } from '../../src/app.js';
import { config } from '../../src/config.js';
import { db } from '../../src/db/client.js';
import { seedDemo } from '../../src/mocks/demo.js';
import { closeStreams, startStreamBroker } from '../../src/services/stream.js';
import { assertTestDatabase } from '../../scripts/test-environment.mjs';

assertTestDatabase(process.env);
if (!config.MOCK_MODE || !config.DEMO_MODE || !config.DATABASE_URL.includes('.test-e2e-'))
  throw new Error('Demo browser rehearsal requires its isolated explicit mock database.');
await seedDemo({ refresh: true });
const cloud = createApp().listen(Number(process.env.E2E_API_PORT ?? 3109), '127.0.0.1');
await once(cloud, 'listening');
const stopBroker = await startStreamBroker();
const control = createServer((req, res) => {
  res.writeHead(req.url === '/health' ? 200 : 404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ ready: req.url === '/health', mode: 'mock', demo: true }));
}).listen(Number(process.env.E2E_CONTROL_PORT ?? 8790), '127.0.0.1');
await once(control, 'listening');
console.log('Hommik isolated demo browser server ready');
let stopping = false;
async function stop() {
  if (stopping) return;
  stopping = true;
  closeStreams();
  await stopBroker();
  control.closeAllConnections();
  cloud.closeAllConnections();
  await Promise.all([
    new Promise<void>((resolve) => control.close(() => resolve())),
    new Promise<void>((resolve) => cloud.close(() => resolve())),
  ]);
  await db.$disconnect();
}
process.once('SIGINT', () => void stop());
process.once('SIGTERM', () => void stop());
