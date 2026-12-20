import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/junior-circle-tangent-radius-perpendicular.pw.ts',
  fullyParallel: false,
  reporter: 'list',
  retries: 0,
  workers: 1,
  use: {
    baseURL: process.env.ONLINE_BASE_URL ?? 'http://127.0.0.1:4173',
    browserName: 'chromium',
    headless: true,
    launchOptions: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
      ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH, args: ['--no-sandbox'] }
      : undefined,
  },
  webServer: process.env.ONLINE_BASE_URL ? undefined : {
    command: 'VITE_BASE_PATH=/ npm run dev -- --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173/',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
