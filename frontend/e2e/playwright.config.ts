import { defineConfig } from '@playwright/test';

/**
 * Browser tests against a running preview + backend (scripts/e2e.mjs starts both on private ports and a copy of
 * backend/mock.db). Projects:
 * - smoke: every part's end-to-end smoke tests (run at the end of each part);
 * - visual: screenshots at every screen size (end of the whole task, or on request);
 * - soak: the 2-hour unattended display run (end of the whole task, or on request).
 */
export default defineConfig({
  testDir: '.',
  outputDir: '../node_modules/.e2e-results',
  timeout: 90_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [['dot']],
  use: {
    baseURL: process.env.E2E_BASE_URL ?? 'http://localhost:4176',
    // Locally the installed Chrome; CI installs Playwright's Chromium.
    channel: process.env.CI ? undefined : 'chrome',
    viewport: { width: 1280, height: 900 },
    locale: 'et-EE',
    timezoneId: 'Europe/Tallinn',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'smoke', testMatch: /.*\.smoke\.ts$/ },
    { name: 'visual', testMatch: /.*\.visual\.ts$/ },
    { name: 'soak', testMatch: /.*\.soak\.ts$/, timeout: 3 * 60 * 60_000 },
  ],
});
