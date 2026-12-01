import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 45_000,
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL: 'http://127.0.0.1:4329', channel: 'chrome', trace: 'retain-on-failure' },
  webServer: { command: 'npx astro preview --port 4329 --host 127.0.0.1', url: 'http://127.0.0.1:4329', reuseExistingServer: false, timeout: 60_000 },
  projects: [
    { name: 'escritorio', use: { ...devices['Desktop Chrome'], channel: 'chrome', viewport: { width: 1440, height: 900 } } },
    { name: 'movil', use: { ...devices['Pixel 7'], channel: 'chrome' } },
  ],
});
