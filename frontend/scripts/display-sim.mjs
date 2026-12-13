#!/usr/bin/env node
/**
 * The wall display against Codex's Pi setup simulator (`npm run device:simulate -- --setup-state=<state>`).
 *
 *   node scripts/display-sim.mjs --setup-state=wifi_setup --web http://localhost:4176 [--port 4190]
 *
 * Starts the simulator (the real agent Provisioning class with fixture networks), then serves one origin where
 * `/local/setup/*` comes from the simulator, `/local/status` is derived from its snapshot (the simulator has no
 * status route; on a Pi the agent serves both), and everything else (the built page, `/api`) is passed to `--web`,
 * e.g. the preview that `node scripts/e2e.mjs --keep` prints. Open the printed /ekraan URL. Ctrl+C stops both.
 */
import { spawn, spawnSync } from 'node:child_process';
import { createServer, request } from 'node:http';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** `--name=value` and `--name value` both work. */
const args = {};
const argv = process.argv.slice(2);
for (let index = 0; index < argv.length; index += 1) {
  const [key, ...rest] = argv[index].replace(/^--/, '').split('=');
  args[key] = rest.length > 0 ? rest.join('=') : argv[index + 1]?.startsWith('--') === false ? argv[(index += 1)] : '';
}
const state = args['setup-state'];
const web = new URL(args.web || 'http://localhost:4176');
if (!state) {
  console.error('Usage: node scripts/display-sim.mjs --setup-state=<fixture> [--web <origin>] [--port <n>]');
  process.exit(2);
}

const backend = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', 'backend');
const simulator = spawn(process.execPath, [join(backend, 'node_modules', 'tsx', 'dist', 'cli.mjs'), 'scripts/device-simulate.ts', `--setup-state=${state}`], {
  cwd: backend,
  stdio: ['ignore', 'pipe', 'inherit'],
  // Setup states never open the database, but the backend's config still validates the URL's form.
  env: {
    ...process.env,
    DATABASE_URL: (process.env.DATABASE_URL ?? '').startsWith('postgres')
      ? process.env.DATABASE_URL
      : 'postgresql://simulator@127.0.0.1:5432/hommik_display_sim_unused',
  },
});
const stop = () => {
  if (simulator.exitCode === null) {
    if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(simulator.pid), '/T', '/F'], { stdio: 'ignore' });
    else simulator.kill('SIGTERM');
  }
};
process.once('SIGINT', () => {
  stop();
  process.exit(130);
});

const agentUrl = await new Promise((resolveUrl, reject) => {
  let output = '';
  simulator.stdout.on('data', (chunk) => {
    output += chunk;
    process.stdout.write(chunk);
    const match = /Local Pi setup state (http:\/\/127\.0\.0\.1:\d+)\/local\/setup\/state/.exec(output);
    if (match) resolveUrl(new URL(match[1]));
  });
  simulator.once('exit', (code) => reject(new Error(`simulator exited (${code})`)));
});

/** Forwards a request to `target`, as the same-origin agent would see it (no Origin, the target's Host). */
function forward(req, res, target) {
  const headers = { ...req.headers, host: target.host };
  delete headers.origin;
  const upstream = request({ host: target.hostname, port: target.port, path: req.url, method: req.method, headers, autoSelectFamily: true }, (response) => {
    res.writeHead(response.statusCode ?? 502, response.headers);
    response.pipe(res);
  });
  upstream.on('error', () => {
    if (!res.headersSent) res.writeHead(502, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: { code: 'SIMULATOR_UNREACHABLE', message: 'Simulator or web origin is not answering.' } }));
  });
  req.pipe(upstream);
}

const json = (res, status, body) => {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
};

const server = createServer(async (req, res) => {
  const path = new URL(req.url ?? '/', 'http://local').pathname;
  if (path.startsWith('/local/setup/')) return forward(req, res, agentUrl);
  if (path === '/local/status') {
    try {
      const snapshot = await (await fetch(new URL('/local/setup/state', agentUrl))).json();
      const online = snapshot.network !== 'none';
      return json(res, 200, {
        deviceId: 'simulator',
        online,
        offline: !online,
        paired: snapshot.paired,
        statusText_et: online ? 'Ühendatud' : 'Ühendus puudub',
        statusText_en: online ? 'Connected' : 'Offline',
        lastDataAt: null,
        timeSynced: true,
        clockOffsetMs: 0,
      });
    } catch {
      return json(res, 502, { error: { code: 'SIMULATOR_UNREACHABLE', message: 'Simulator is not answering.' } });
    }
  }
  if (path === '/local/heartbeat') return json(res, 200, { accepted: true });
  if (path.startsWith('/local/')) return json(res, 404, { error: { code: 'NOT_FOUND', message: 'Not simulated.' } });
  return forward(req, res, web);
});
server.listen(Number(args.port || 0), '127.0.0.1', () => {
  console.log(`Display against the simulator: http://127.0.0.1:${server.address().port}/ekraan`);
});
