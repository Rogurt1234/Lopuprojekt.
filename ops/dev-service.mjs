import { spawn } from 'node:child_process';
import { readFile, access } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..');
const require = createRequire(path.join(root, 'backend/package.json'));
const { parse } = require('dotenv');
const environment = { ...parse(await readFile(path.join(root, 'backend/.env'), 'utf8').catch(() => '')), ...process.env };
const service = process.argv[2];
const port = service === 'backend' ? Number(environment.PORT || 3001) : service === 'frontend' ? 5173 : Number(new URL(environment.FORECAST_SERVICE_URL || 'http://127.0.0.1:8010').port || 80);
const host = service === 'frontend' ? 'localhost' : '127.0.0.1';
const route = service === 'frontend' ? '/' : '/health';
try {
  const response = await fetch(`http://${host}:${port}${route}`, { signal: AbortSignal.timeout(1500) });
  if (response.ok || response.status === 503) { console.log(`Using the existing ${service} on ${host}:${port}`); process.exit(0); }
} catch { /* Start this service when no existing listener answers. */ }
let command = process.execPath, args, cwd = root;
if (service === 'forecast') {
  cwd = path.join(root, 'forecast');
  command = path.join(cwd, '.venv', process.platform === 'win32' ? 'Scripts/python.exe' : 'bin/python');
  await access(command).catch(() => { throw new Error('Forecast Python environment missing; run npm run setup'); });
  args = ['-m', 'uvicorn', 'src.app:app', '--host', '127.0.0.1', '--port', String(port), '--workers', '1'];
} else if (['backend', 'frontend'].includes(service)) {
  cwd = path.join(root, service);
  args = [process.env.npm_execpath, 'run', 'dev'];
  if (!args[0]) throw new Error('Launch through npm run dev:all');
  if (service === 'frontend') environment.VITE_API_PROXY_TARGET = `http://127.0.0.1:${environment.PORT || 3001}`;
} else throw new Error('Unknown development service');
const child = spawn(command, args, { cwd, env: { ...environment, PYTHONUTF8: '1' }, stdio: 'inherit', windowsHide: true });
child.on('error', error => { console.error(`${service}: ${error.message}`); process.exitCode = 1; });
child.on('exit', code => { process.exitCode = code ?? 1; });
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
