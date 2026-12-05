import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'tests/e2e',
  testMatch: '*.spec.ts',
  workers: 1,
  timeout: 60000,
  retries: 0,
  reporter: [
    ['list'],
    [
      'json',
      {
        outputFile:
          process.env.DEMO_MODE === 'true'
            ? 'verification/e2e-demo-scenarios.json'
            : 'verification/e2e-v8.json',
      },
    ],
  ],
  use: {
    baseURL: 'http://127.0.0.1:4180',
    browserName: 'chromium',
    channel: process.platform === 'win32' ? 'chrome' : undefined,
    trace: 'retain-on-failure',
  },
  webServer: {
    command:
      'node ../frontend/node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4180 --strictPort',
    cwd: '../frontend',
    url: 'http://127.0.0.1:4180',
    reuseExistingServer: false,
    env: { VITE_API_PROXY_TARGET: 'http://127.0.0.1:3109' },
  },
});
