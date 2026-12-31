/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Application installée : hors ligne, contenu gardé, manifeste, icônes, image de partage, installation.
 */

import { expect, test, type Page } from '@playwright/test';
import { open, violations } from '../../../packages/ui/e2e/open-page';

test.use({ serviceWorkers: 'allow' });

/** Ouvre l'accueil et attend que tout soit gardé dans le téléphone. */
async function ready(page: Page): Promise<string[]> {
  const errors = await open(page, 'light', '/');
  // `waitForFunction` n'attend pas une réponse asynchrone : `poll` si
  await expect.poll(() => page.evaluate(async () => (await caches.match('/api/v1/offline?language=fr')) !== undefined && navigator.serviceWorker.controller !== null), { timeout: 20_000 }).toBe(true);

  return errors;
}

test('hors ligne : une fiche jamais ouverte s\'affiche, et le bandeau dit de quand elle date', async ({ page, context, browserName }) => {
  test.skip(browserName === 'webkit', 'Playwright ne sait pas couper internet pour ce moteur quand une copie est gardée');
  await ready(page);
  await context.setOffline(true);
  await page.goto('/citoyen/maison-terrain/louer');
  await expect(page.getByRole('heading', { level: 1, name: 'Je loue : avance et caution' })).toBeVisible();
  await expect(page.getByText('Visite la maison')).toBeVisible();
  await expect(page.getByText(/Informations gardées le/)).toBeVisible();
  await page.goto('/pharmacies');
  await expect(page.getByRole('heading', { level: 1, name: /pharmacie/i })).toBeVisible();
  await page.goto('/urgences');
  await expect(page.getByRole('link', { name: /118/ }).or(page.getByRole('button', { name: /118/ })).first()).toBeVisible();
  expect(await violations(page)).toEqual([]);
});

test('la copie est la même pour tous : elle ne dit pas quelle fiche a été lue', async ({ page }) => {
  await ready(page);
  /** Adresses gardées dans le téléphone, triées. */
  const kept = () => page.evaluate(async () => (await Promise.all((await caches.keys()).map(async (name) => (await (await caches.open(name)).keys()).map((item) => item.url)))).flat().sort());
  const before = await kept();
  await page.goto('/citoyen/famille-violences/viol');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(await kept()).toEqual(before);
  expect(before.some((url) => url.includes('/guides/viol'))).toBe(true);
  expect(before.some((url) => url.includes('/citoyen/'))).toBe(false);
});

test('une mise à jour incomplète ne se range pas : le téléphone réessaiera', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'Seul Chromium laisse simuler les réponses reçues par le mode hors ligne');
  await ready(page);
  /** Version du contenu gardé dans le téléphone. */
  const version = () => page.evaluate(async () => (await (await caches.match('/api/v1/offline?language=fr'))!.json() as { version: string }).version);
  /** Demande la mise à jour et attend qu'elle soit finie, réussie ou non. */
  const update = () => page.evaluate(() => new Promise<void>((done) => {
    navigator.serviceWorker.addEventListener('message', () => done(), { once: true });
    navigator.serviceWorker.controller!.postMessage({ base: '/api/v1', language: 'fr' });
  }));
  const before = await version();
  let broken = true;
  await context.route('**/api/v1/offline?*', async (route) => {
    const answer = await route.fetch();
    await route.fulfill({ response: answer, json: { ...await answer.json() as object, version: 'nouvelle' } });
  });
  // L'API tombe au milieu : le serveur donne sa copie de secours, avec les anciens numéros
  await context.route('**/api/v1/site?*', async (route) => {
    const answer = await route.fetch();
    await route.fulfill({ response: answer, headers: { ...answer.headers(), ...(broken ? { 'x-lafia-secours': '1' } : {}) } });
  });
  await update();
  expect(await version()).toBe(before);
  broken = false;
  await update();
  expect(await version()).toBe('nouvelle');
});

test('manifeste, icônes et images de partage', async ({ request }) => {
  const manifest = await (await request.get('/manifest.webmanifest')).json() as { name: string; icons: { src: string; sizes: string }[]; shortcuts: { url: string }[] };
  expect(manifest.name).toBe('Lafia');
  expect(manifest.shortcuts[0]?.url).toBe('/urgences');
  for (const icon of manifest.icons) {
    const image = await (await request.get(icon.src)).body();
    // Largeur écrite dans l'en-tête du PNG
    expect(`${image.readUInt32BE(16)}x${image.readUInt32BE(20)}`).toBe(icon.sizes);
  }
  expect((await request.get('/icones/autre.png')).status()).toBe(404);

  const html = await (await request.get('/citoyen/travail/salaire-impaye')).text();
  const shared = /property="og:image" content="([^"]+)"/.exec(html)?.[1] ?? '';
  expect(shared).toMatch(/^http:\/\/.+\/partage\/citoyen\/travail\/salaire-impaye\.png$/);
  const picture = await request.get(new URL(shared).pathname);
  expect(picture.headers()['content-type']).toBe('image/png');
  expect((await picture.body()).readUInt32BE(16)).toBe(1200);
});

test('installer : le bouton n\'apparaît que si le navigateur le propose, et disparaît ensuite', async ({ page, isMobile, browserName }) => {
  test.skip(isMobile && browserName === 'webkit', 'Sur iPhone, la marche à suivre remplace le bouton');
  await open(page, 'light', '/plus');
  await expect(page.getByRole('button', { name: 'Installer' })).toHaveCount(0);
  await page.evaluate(() => {
    const offer = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), { prompt: () => Promise.resolve({ outcome: 'accepted' }) });
    window.dispatchEvent(offer);
  });
  expect(await violations(page)).toEqual([]);
  await page.getByRole('button', { name: 'Installer' }).click();
  await expect(page.getByRole('button', { name: 'Installer' })).toHaveCount(0);
});

test('iPhone : la marche à suivre s\'affiche', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'standalone', { value: false, configurable: true });
    Object.defineProperty(navigator, 'maxTouchPoints', { value: 5, configurable: true });
  });
  await open(page, 'light', '/plus');
  await expect(page.getByText('Choisis « Sur l\'écran d\'accueil »')).toBeVisible();
  expect(await violations(page)).toEqual([]);
});
