import 'dotenv/config';
import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { z } from 'zod';
import { config } from '../src/config.js';
const base = `http://127.0.0.1:${config.PORT}`;
const filename = 'var/device-simulator.json';
const stateSchema = z.object({
  base: z.string(),
  deviceId: z.string(),
  deviceToken: z.string().regex(/^[a-f0-9]{64}$/),
});
async function call(path: string, method: string, body?: unknown, token?: string) {
  const response = await fetch(base + '/api/v1' + path, {
    method,
    signal: AbortSignal.timeout(8000),
    headers: {
      ...(token ? { Authorization: 'Bearer ' + token } : {}),
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const value: unknown = await response.json();
  if (!response.ok)
    throw new Error(
      'Device simulator request failed: HTTP ' + response.status + '. Run npm run doctor.',
    );
  return value;
}
let state = await readFile(filename, 'utf8')
  .then((text) => stateSchema.safeParse(JSON.parse(text)))
  .catch(() => null);
if (!state?.success || state.data.base !== base) {
  const registered = stateSchema
    .omit({ base: true })
    .parse(
      await call('/devices/register', 'POST', {
        hardwareSerial: 'dev-simulator-' + randomUUID(),
        appVersion: '7.1.1',
      }),
    );
  const saved = { base, ...registered };
  await mkdir('var', { recursive: true });
  await writeFile(filename, JSON.stringify(saved, null, 2) + '\n', { mode: 0o600 });
  state = stateSchema.safeParse(saved);
}
if (!state.success) throw new Error('Invalid simulator credential state');
const { deviceId, deviceToken } = state.data;
const status = z
  .object({ device: z.object({ paired: z.boolean() }) })
  .parse(await call(`/devices/${deviceId}/status`, 'GET', undefined, deviceToken));
if (status.device.paired)
  console.log(
    'Simulator ' + deviceId + ' is already paired. Its private credential is stored in ' + filename,
  );
else {
  const pairing = z
    .object({ code: z.string(), qrUrl: z.url(), expiresAt: z.iso.datetime() })
    .parse(await call('/devices/pairing-code', 'POST', {}, deviceToken));
  console.log(
    `Device: ${deviceId}\nPairing code: ${pairing.code}\nOpen in a normal browser: ${pairing.qrUrl}\nExpires: ${pairing.expiresAt}\nNo device login is required. Private token saved in ${filename}; never put it in a browser URL.`,
  );
}
