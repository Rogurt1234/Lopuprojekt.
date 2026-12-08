import { defineConfig } from '@playwright/test';
const smoke = process.env.HOMMIK_E2E_SMOKE === 'true';
export default defineConfig({
  testDir: 'tests/e2e',
  testMatch: '*.spec.ts',
  workers: 1,
  timeout: 60000,
  retries: 0,
  reporter: [
    [smoke ? 'dot' : 'list'],
    [
      'json',
      {
        outputFile: smoke
          ? 'verification/e2e-smoke.json'
          : process.env.DEMO_MODE === 'true'
            ? 'verification/e2e-demo-scenarios.json'
            : 'verification/e2e-v8.json',
      },
    ],
  ],
  use: {
    baseURL: smoke ? 'http://127.0.0.1:3109' : 'http://127.0.0.1:4180',
    browserName: 'chromium',
    channel: process.platform === 'win32' ? 'chrome' : undefined,
    trace: 'retain-on-failure',
  },
  webServer: smoke
    ? undefined
    : {
        command:
          'node ../frontend/node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4180 --strictPort',
        cwd: '../frontend',
        url: 'http://127.0.0.1:4180',
        reuseExistingServer: false,
        env: { VITE_API_PROXY_TARGET: 'http://127.0.0.1:3109' },
      },
});
