import { config } from '../config.js';
import { assertDemoDatabase } from '../../scripts/demo-environment.mjs';
export function assertFrontendDemo() {
  if (!config.DEMO_MODE || !config.MOCK_MODE || config.NODE_ENV === 'production')
    throw new Error('Frontend demo requires its isolated explicit mock runtime.');
  assertDemoDatabase({
    ...process.env,
    DEMO_MODE: String(config.DEMO_MODE),
    MOCK_MODE: String(config.MOCK_MODE),
    NODE_ENV: config.NODE_ENV,
    DATABASE_URL: config.DATABASE_URL,
  });
}
