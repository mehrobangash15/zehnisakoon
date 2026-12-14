import { defineConfig } from '@playwright/test';
import type { Lang } from './tests/e2e/fixtures';

// Run `npm run build` first. Tests run against the static build in out/,
// served with the same headers Vercel uses (scripts/serve-out.mjs).
// To use an installed Chrome instead of Playwright's browser: PW_CHROME_PATH=/usr/bin/google-chrome
const executablePath = process.env.PW_CHROME_PATH;

const phone = { viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 };
const desktop = { viewport: { width: 1280, height: 860 } };

export default defineConfig<{ lang: Lang }>({
  testDir: 'tests/e2e',
  timeout: 60_000,
  expect: { timeout: 8_000 },
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  retries: 0,
  reporter: [['list'], ['json', { outputFile: 'test-results/results.json' }]],
  use: {
    baseURL: 'http://localhost:4173',
    launchOptions: executablePath ? { executablePath } : {},
    trace: 'retain-on-failure',
    serviceWorkers: 'block',
  },
  webServer: { command: 'node scripts/serve-out.mjs', url: 'http://localhost:4173', reuseExistingServer: true },
  projects: [
    { name: 'urdu-phone', use: { ...phone, lang: 'ur' } },
    { name: 'pashto-phone', use: { ...phone, lang: 'ps' } },
    { name: 'english-phone', use: { ...phone, lang: 'en' } },
    { name: 'urdu-desktop', use: { ...desktop, lang: 'ur' } },
    { name: 'english-desktop', use: { ...desktop, lang: 'en' } },
  ],
});
