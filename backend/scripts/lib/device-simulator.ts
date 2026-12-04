import { randomUUID } from 'node:crypto';
import { setTimeout as delay } from 'node:timers/promises';
import { z } from 'zod';
import '../../src/api/schemas.js';
import {
  deviceFeedSchema,
  deviceHealthSchema,
  engagementSchema,
  displaySettingsSchema,
} from '../../src/api/device-types.js';
import { healthSchema } from '../../src/api/schemas.js';
import { demoCatalogueSchema } from '../../src/api/demo-types.js';
import { SimulatorHttp, SimulatorHttpError } from './simulator-http.js';
import {
  SimulatorState,
  simulatorCredentialSchema,
  type SimulatorCredential,
} from './simulator-state.js';
import { simulatorLoopback, type SimulatorOptions } from './simulator-options.js';
const statusSchema = z.object({
  device: z.object({ id: z.string(), paired: z.boolean() }),
  generation: z.number().int(),
});
const heartbeatSchema = z.object({ paired: z.boolean(), generation: z.number().int() });
const pairingSchema = z.object({
  code: z.string(),
  qrUrl: z.url(),
  expiresAt: z.iso.datetime({ offset: true }),
});
const userSchema = z.object({ user: z.object({ id: z.string(), email: z.email() }) });
type Dependencies = {
  root: string;
  origin: string;
  signal: AbortSignal;
  nodeEnv: string;
  log: (message: string) => void;
};
export async function runDeviceSimulator(options: SimulatorOptions, dependencies: Dependencies) {
  if (dependencies.nodeEnv === 'production')
    throw new Error('Device simulation refuses production execution.');
  if (options.pair && !simulatorLoopback(options.base))
    throw new Error('Automatic pairing requires a loopback demo server.');
  const { signal, log } = dependencies;
  const http = new SimulatorHttp(options.base, dependencies.origin, signal);
  const summary = {
    cycles: 0,
    devices: options.count,
    heartbeats: 0,
    feeds: 0,
    engagement: 0,
    skipped: 0,
    errors: 0,
  };
  const started = performance.now();
  try {
    if (options.pair) {
      const health = await http.call('/health', healthSchema);
      if (health.mode !== 'mock')
        throw new Error('Automatic pairing refuses a real server before registration.');
      const login = await http.call('/api/v1/auth/login', userSchema, 'POST', {
        email: options.pair,
        password: 'Hommik-demo-2026!',
      });
      if (login.user.email !== options.pair)
        throw new Error('The authenticated demo persona does not match.');
      const catalogue = await http.call('/api/v1/demo/catalog', demoCatalogueSchema);
      if (catalogue.profile.userId !== login.user.id)
        throw new Error('A matching isolated demo profile is required.');
    }
    const state = await SimulatorState.open(dependencies.root, options);
    for (let index = 0; index < options.count; index++) {
      signal.throwIfAborted();
      if (!state.devices[index]) {
        const registered = await http.call(
          '/api/v1/devices/register',
          simulatorCredentialSchema,
          'POST',
          {
            hardwareSerial: 'dev-simulator-' + randomUUID(),
            appVersion: 'hommik-simulator/30',
            screenSize: {
              widthPx: index % 2 ? 1280 : 720,
              heightPx: index % 2 ? 720 : 1280,
              diagonalInch: null,
            },
          },
        );
        state.devices.push(registered);
        await state.save();
      }
      const credential = state.devices[index]!;
      const status = await http.call(
        `/api/v1/devices/${credential.deviceId}/status`,
        statusSchema,
        'GET',
        undefined,
        credential.deviceToken,
      );
      if (status.device.id !== credential.deviceId)
        throw new Error('Simulator status device mismatch.');
      if (options.pair && status.device.paired) {
        await http.call(`/api/v1/devices/${credential.deviceId}/status`, statusSchema);
      }
      if (!status.device.paired) {
        const pairing = await http.call(
          '/api/v1/devices/pairing-code',
          pairingSchema,
          'POST',
          {},
          credential.deviceToken,
        );
        if (options.pair) {
          await http.call(
            '/api/v1/devices/pair',
            z.object({
              device: z.object({ id: z.literal(credential.deviceId), paired: z.literal(true) }),
            }),
            'POST',
            { code: pairing.code },
          );
          await http.call(
            `/api/v1/me/devices/${credential.deviceId}`,
            z.object({ device: z.object({ id: z.literal(credential.deviceId) }) }),
            'PATCH',
            {
              name: `Simulator ${index + 1}`,
              room: index % 2 ? 'Simulated office' : 'Simulated kitchen',
            },
          );
          await http.call(
            `/api/v1/devices/${credential.deviceId}/display-settings`,
            displaySettingsSchema,
            'PUT',
            { orientation: index % 2 ? 'landscape' : 'portrait' },
          );
          log(
            `Device ${credential.deviceId}: paired Simulator ${index + 1} (${index % 2 ? 'landscape' : 'portrait'}).`,
          );
        } else
          log(
            `Device ${credential.deviceId}: pair ${pairing.code} at ${pairing.qrUrl} (expires ${pairing.expiresAt}).`,
          );
      }
    }
    do {
      signal.throwIfAborted();
      const selected = state.devices.slice(0, options.count);
      let next = 0;
      await Promise.all(
        Array.from({ length: Math.min(4, selected.length) }, async () => {
          for (;;) {
            const credential = selected[next++];
            if (!credential || signal.aborted) return;
            try {
              await cycle(credential);
            } catch (error) {
              if (signal.aborted) return;
              summary.errors++;
              log(
                `Device ${credential.deviceId}: ${error instanceof SimulatorHttpError ? error.message : 'Invalid or unavailable simulator response.'}`,
              );
            }
          }
        }),
      );
      summary.cycles++;
      log(
        `Cycle ${summary.cycles}: ${summary.heartbeats} heartbeats, ${summary.feeds} feeds, ${summary.engagement} scene events, ${summary.skipped} skipped, ${summary.errors} errors (cumulative).`,
      );
      if (!options.once) await delay(options.interval * 1000, undefined, { signal });
    } while (!options.once);
    async function cycle(credential: SimulatorCredential) {
      const path = '/api/v1/devices/' + credential.deviceId;
      const heartbeat = deviceHealthSchema.parse({
        appVersion: 'hommik-simulator/30',
        osVersion: 'Node simulator/' + process.platform,
        uptimeSec: Math.floor((performance.now() - started) / 1000),
        cpuTempC: null,
        freeDiskBytes: null,
        wifiSignalDbm: null,
        currentScene: null,
        lastError: null,
      });
      const pulse = await http.call(
        path + '/heartbeat',
        heartbeatSchema,
        'POST',
        heartbeat,
        credential.deviceToken,
      );
      summary.heartbeats++;
      if (!pulse.paired) {
        summary.skipped++;
        return;
      }
      if (options.pair) await http.call(path + '/status', statusSchema);
      const feed = await http.call(
        path + '/feed',
        deviceFeedSchema,
        'GET',
        undefined,
        credential.deviceToken,
      );
      summary.feeds++;
      if (feed.deviceId !== credential.deviceId) throw new Error('Simulator feed device mismatch.');
      const status = await http.call(
        path + '/status',
        statusSchema,
        'GET',
        undefined,
        credential.deviceToken,
      );
      if (
        !status.device.paired ||
        status.device.id !== credential.deviceId ||
        status.generation !== pulse.generation ||
        feed.generation !== pulse.generation ||
        Date.parse(feed.validUntil) <= Date.now() ||
        Date.parse(feed.ownerLeaseExpiresAt) <= Date.now()
      ) {
        summary.skipped++;
        return;
      }
      const scenes = feed.scenes.filter((scene) => Date.parse(scene.expiresAt) > Date.now());
      const scene = scenes[summary.cycles % Math.max(1, scenes.length)];
      if (!feed.available || !scene) {
        summary.skipped++;
        return;
      }
      const input = engagementSchema.parse({
        events: [
          {
            id: randomUUID(),
            type: 'scene.shown',
            sceneId: scene.id,
            occurredAt: new Date().toISOString(),
          },
        ],
      });
      const result = await http.call(
        path + '/events',
        z.object({
          accepted: z.number().int().nonnegative(),
          duplicates: z.number().int().nonnegative(),
        }),
        'POST',
        input,
        credential.deviceToken,
      );
      summary.engagement += result.accepted;
    }
  } catch (error) {
    if (!signal.aborted) throw error;
  } finally {
    await http
      .logout()
      .catch(() => log('Simulator session cleanup failed; no credential was printed.'));
  }
  return summary;
}
