import { defineConfig } from '@playwright/test';

// Visual regression per template and language. Run `npm run build` first.
// Baselines are per OS (Playwright suffix); update with `npm run test:visual:update`.
export default defineConfig({
  testDir: 'tests/visual',
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4337', channel: 'chrome' },
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: 'disabled' } },
  webServer: { command: 'python -m http.server 4337 --directory dist', url: 'http://localhost:4337/en/', reuseExistingServer: true },
});
