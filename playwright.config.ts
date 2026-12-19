import { defineConfig } from '@playwright/test';

const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
const usePreview = process.env.PLAYWRIGHT_USE_PREVIEW === '1';

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.pw.ts',
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    browserName: 'chromium',
    headless: true,
    launchOptions: executablePath ? { executablePath, args: ['--no-sandbox'] } : undefined,
  },
  webServer: {
    command: usePreview
      ? 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort'
      : 'npm run dev -- --host 127.0.0.1 --port 4173 --strictPort',
    url: usePreview ? 'http://127.0.0.1:4173/MathPhysics-3D/' : 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI && !usePreview,
    timeout: 30_000,
  },
});
