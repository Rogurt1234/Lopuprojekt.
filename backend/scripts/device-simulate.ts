import 'dotenv/config';
import { simulatorOptions } from './lib/simulator-options.js';
import { runDeviceSimulator } from './lib/device-simulator.js';
import { SimulatorHttpError } from './lib/simulator-http.js';
const controller = new AbortController();
const stop = () => controller.abort();
process.once('SIGINT', stop);
process.once('SIGTERM', stop);
try {
  const args = process.argv.slice(2);
  const setup =
    args.length === 1 ? /^--setup-state=([a-z_]+)$/.exec(args[0] ?? '')?.[1] : undefined;
  const remote =
    args.length === 1 ? /^--remote-state=([a-z_0-9]+)$/.exec(args[0] ?? '')?.[1] : undefined;
  if (setup) {
    const simulatorFile = new URL('../../device/scripts/simulate-setup.mjs', import.meta.url).href;
    const { simulateSetup } = (await import(simulatorFile)) as {
      simulateSetup: (scenario: string, signal: AbortSignal) => Promise<void>;
    };
    await simulateSetup(setup, controller.signal);
  } else if (remote) {
    const remoteFile = new URL('../../device/scripts/simulate-remote.mjs', import.meta.url).href;
    const { simulateRemote } = (await import(remoteFile)) as {
      simulateRemote: (scenario: string, signal: AbortSignal) => Promise<void>;
    };
    await simulateRemote(remote, controller.signal);
  } else {
    const { config } = await import('../src/config.js');
    const options = simulatorOptions(args, `http://127.0.0.1:${config.PORT}`);
    const summary = await runDeviceSimulator(options, {
      root: process.cwd(),
      origin: new URL(config.PUBLIC_APP_URL).origin,
      signal: controller.signal,
      nodeEnv: config.NODE_ENV,
      log: (message) => console.log(message),
    });
    if (summary.errors) process.exitCode = 1;
  }
} catch (error) {
  if (!controller.signal.aborted) {
    console.error(
      error instanceof SimulatorHttpError
        ? error.message
        : 'Simulator stopped: invalid arguments, state or demo setup. Check DEMO.md; existing credentials were preserved.',
    );
    process.exitCode = 1;
  }
} finally {
  process.off('SIGINT', stop);
  process.off('SIGTERM', stop);
}
