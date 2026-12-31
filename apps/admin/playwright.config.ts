/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Parcours de l'admin construite, avec sa propre API et sa propre base, jamais les vraies.
 */

import { defineConfig, devices } from '@playwright/test';
import { API_PORT, STATES } from './e2e/accounts';

const PORT = Number(process.env.PORT ?? 3410);
const manager = { storageState: STATES.manager };

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  workers: 2,
  reporter: 'list',
  use: { baseURL: `http://localhost:${PORT}`, trace: 'retain-on-failure' },
  projects: [
    // Entre une fois par compte ; les autres parcours reprennent la session
    { name: 'connexion', testMatch: /sessions\.setup\.ts/ },
    { name: 'chrome', dependencies: ['connexion'], use: { ...devices['Desktop Chrome'], ...manager, viewport: { width: 1280, height: 900 } } },
    { name: 'firefox', dependencies: ['connexion'], use: { ...devices['Desktop Firefox'], ...manager, viewport: { width: 1280, height: 900 } } },
    { name: 'safari', dependencies: ['connexion'], use: { ...devices['Desktop Safari'], ...manager, viewport: { width: 1280, height: 900 } } },
    { name: 'petit-android', dependencies: ['connexion'], use: { ...devices['Pixel 7'], ...manager, viewport: { width: 360, height: 740 } } },
    { name: 'iphone', dependencies: ['connexion'], use: { ...devices['iPhone 13'], ...manager } },
  ],
  // L'admin construite, comme en vrai : lancer `npm run build` avant
  webServer: [
    { command: 'sh e2e/start-api.sh', url: `http://localhost:${API_PORT}/up`, reuseExistingServer: true, timeout: 60_000, env: { API_PORT: String(API_PORT) } },
    { command: 'npm run preview', url: `http://localhost:${PORT}/`, reuseExistingServer: true, timeout: 60_000, env: { PORT: String(PORT), NUXT_API_ORIGIN: `http://localhost:${API_PORT}` } },
  ],
});
