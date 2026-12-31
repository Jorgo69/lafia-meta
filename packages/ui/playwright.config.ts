/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Parcours de /design-system dans de vrais navigateurs : Chromium, Firefox et WebKit (moteur de Safari), au bureau et au téléphone.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 13:13 (port au choix)
 */

import { defineConfig, devices } from '@playwright/test';

// Autre port si le catalogue tourne déjà en développement : PORT=3201 npm run test:e2e
const PORT = Number(process.env.PORT ?? 3200);

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  workers: 2,
  reporter: 'list',
  use: { baseURL: `http://localhost:${PORT}`, trace: 'retain-on-failure' },
  projects: [
    { name: 'chrome', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 900 } } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], viewport: { width: 1280, height: 900 } } },
    { name: 'safari', use: { ...devices['Desktop Safari'], viewport: { width: 1280, height: 900 } } },
    { name: 'petit-android', use: { ...devices['Pixel 7'], viewport: { width: 360, height: 740 } } },
    { name: 'iphone', use: { ...devices['iPhone 13'] } },
  ],
  // Version construite, comme en vrai : lancer `npm run build` avant
  webServer: { command: 'npm run preview', url: `http://localhost:${PORT}/design-system`, reuseExistingServer: true, timeout: 60_000 },
});
