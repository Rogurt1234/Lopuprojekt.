import { spawn, type ChildProcess } from 'node:child_process';
import { open, readFile, writeFile } from 'node:fs/promises';
import type { AddressInfo } from 'node:net';
import { once } from 'node:events';
import { z } from 'zod';
import { createApp } from '../src/app.js';
import { config } from '../src/config.js';
import { db } from '../src/db/client.js';
import { seedDemo } from '../src/mocks/demo.js';
import { closeStreams, startStreamBroker } from '../src/services/stream.js';
import { checkDatabaseReadiness } from '../src/services/database-readiness.js';
import { developmentScenarioIds } from '../src/api/development-types.js';
import { assertTestDatabase } from './test-environment.mjs';
assertTestDatabase(process.env);
if (!config.MOCK_MODE || !config.DEMO_MODE)
  throw new Error('An isolated explicit demo/mock audit is required.');
const selection = process.argv.find((arg) => arg.startsWith('--scenario='))?.slice(11);
const scenarios = selection
  ? [z.enum(['baseline', ...developmentScenarioIds]).parse(selection)]
  : [...developmentScenarioIds];
const prefix = 'mock-scenarios-' + Date.now();
const outcomes: {
  scenario: string;
  exitCode: number;
  complete: boolean;
  passed: number;
  failed: number;
  report: string;
  log: string;
}[] = [];
let cancelled = false,
  active: ChildProcess | undefined;
const cancel = () => {
  cancelled = true;
  active?.kill('SIGTERM');
};
const message = (value: unknown) => {
  if (z.object({ kind: z.literal('stop') }).safeParse(value).success) cancel();
};
process.on('message', message);
process.once('SIGINT', cancel);
process.once('SIGTERM', cancel);
try {
  for (const scenario of scenarios) {
    if (cancelled) break;
    await seedDemo({ refresh: true });
    if (cancelled) break;
    if (!(await checkDatabaseReadiness())) throw new Error('Isolated audit database is not ready.');
    const server = createApp().listen(0, '127.0.0.1');
    await once(server, 'listening');
    const stop = await startStreamBroker();
    const base = 'http://127.0.0.1:' + (server.address() as AddressInfo).port;
    const label = prefix + '-' + scenario;
    const log = 'verification/audit-' + label + '.log';
    const output = await open(log, 'wx');
    console.log('Auditing ' + scenario + '; full results: verification/audit-' + label + '.md');
    let exitCode = 1;
    try {
      exitCode = await new Promise<number>((resolve, reject) => {
        const child = (active = spawn(
          process.execPath,
          [
            '--import',
            'tsx',
            'scripts/audit.ts',
            '--mode=mock',
            '--base=' + base,
            '--label=' + label,
            ...(scenario === 'baseline' ? [] : ['--scenario=' + scenario]),
          ],
          { env: process.env, stdio: ['ignore', output.fd, output.fd], windowsHide: true },
        ));
        child.once('error', reject);
        child.once('exit', (code) => {
          active = undefined;
          resolve(code ?? 1);
        });
      });
    } finally {
      await output.close();
      closeStreams();
      await stop();
      server.closeAllConnections();
      await new Promise<void>((resolve) => server.close(() => resolve()));
    }
    const report = 'verification/audit-' + label + '.json';
    const result = await readFile(report, 'utf8')
      .then((text) =>
        z
          .object({ complete: z.boolean(), passed: z.number(), failed: z.number() })
          .parse(JSON.parse(text)),
      )
      .catch(() => ({ complete: false, passed: 0, failed: 1 }));
    outcomes.push({ scenario, exitCode, ...result, report, log });
    console.log(`${scenario}: ${result.passed} passed, ${result.failed} failed; exit ${exitCode}.`);
    if (exitCode !== 0 || !result.complete || result.failed) break;
  }
} finally {
  const qualified =
    !cancelled &&
    outcomes.length === scenarios.length &&
    outcomes.every((row) => row.exitCode === 0 && row.complete && row.failed === 0);
  await writeFile(
    'verification/' + prefix + '.json',
    JSON.stringify(
      { date: new Date().toISOString(), qualified, scenarios: outcomes, expected: scenarios },
      null,
      2,
    ) + '\n',
  );
  await db.$disconnect();
  process.off('message', message);
  process.off('SIGINT', cancel);
  process.off('SIGTERM', cancel);
  if (process.connected) process.disconnect();
  if (!qualified) process.exitCode = 1;
}
