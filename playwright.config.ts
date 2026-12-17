import { defineConfig, devices } from '@playwright/test';

const port = 8090;

// Testet den fertigen Web-Export in WebKit, der Engine von Safari.
export default defineConfig({
  testDir: './tests/web',
  snapshotPathTemplate: '{testDir}/__screenshots__/{projectName}/{arg}{ext}',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  // Schon eine zusätzliche Beschriftung ändert nur rund 260 Pixel.
  expect: { toHaveScreenshot: { maxDiffPixels: 30 } },
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    locale: 'de-DE',
    timezoneId: 'Europe/Berlin',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'iphone', use: devices['iPhone 17'] },
    { name: 'ipad', use: devices['iPad (gen 11)'] },
  ],
  webServer: {
    command: `npx expo export --platform web && node tests/web/serve.mjs ${port}`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
