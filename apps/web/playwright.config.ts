/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:30
 * @ Description: Parcours du site construit, dans Chromium, Firefox et WebKit, au bureau et au téléphone.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 19:36 (lot F)
 */

import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.PORT ?? 3300);

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  workers: 2,
  reporter: 'list',
  // Sans le mode hors ligne : il répondrait à la place des pannes simulées. pwa.spec.ts le rallume
  use: { baseURL: `http://localhost:${PORT}`, serviceWorkers: 'block', trace: 'retain-on-failure' },
  projects: [
    { name: 'chrome', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 900 } } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], viewport: { width: 1280, height: 900 } } },
    { name: 'safari', use: { ...devices['Desktop Safari'], viewport: { width: 1280, height: 900 } } },
    { name: 'petit-android', use: { ...devices['Pixel 7'], viewport: { width: 360, height: 740 } } },
    { name: 'iphone', use: { ...devices['iPhone 13'] } },
  ],
  // Version construite, comme en vrai : lancer `npm run build` avant
  webServer: { command: 'npm run preview', url: `http://localhost:${PORT}/`, reuseExistingServer: true, timeout: 60_000 },
});
