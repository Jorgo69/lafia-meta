/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:55
 * @ Description: Parcours de la page des urgences : appeler au téléphone, copier à l'ordinateur, tenir quand l'API est en panne.
 */

import { expect, test } from '@playwright/test';
import { open, violations } from '../../../packages/ui/e2e/open-page';

const ALL = ['118', '117', '112', '138', '160', '114', '116', '136', '150', '131'];

for (const theme of ['light', 'dark', 'sun']) {
  test(`${theme} : accessible, sans erreur ni débordement, même à 320 px`, async ({ page }) => {
    const errors = await open(page, theme, '/urgences');
    expect(await violations(page)).toEqual([]);
    await page.setViewportSize({ width: 320, height: 640 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test('sans JavaScript, chaque numéro appelle déjà', async ({ request }) => {
  const html = await (await request.get('/urgences')).text();
  for (const number of ALL) expect(html, number).toContain(`href="tel:${number}"`);
});

test('téléphone : la ligne appelle ; ordinateur : elle copie et le dit', async ({ page, isMobile, context, browserName }) => {
  if (!isMobile && browserName === 'chromium') await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await open(page, 'light', '/urgences');
  if (isMobile) {
    await expect(page.getByRole('link', { name: /138.*Aide aux enfants.*Appeler/ })).toHaveAttribute('href', 'tel:138');

    return;
  }
  const row = page.getByRole('button', { name: /138.*Aide aux enfants.*Copier le numéro/ });
  await row.click();
  // Safari et Firefox peuvent refuser la copie en test : dans ce cas on dit de composer le numéro
  await expect(page.getByText(/Numéro copié|Copie impossible/)).toBeVisible();
  if (browserName === 'chromium') expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('138');
});

test('API en panne : la page reste complète', async ({ page }) => {
  await open(page, 'light', '/pharmacies');
  await page.route('**/api/v1/**', (route) => route.abort());
  await page.getByRole('button', { name: /^SOS/ }).click();
  await page.getByRole('dialog').getByRole('link', { name: 'Tous les numéros' }).click();
  await expect(page).toHaveURL(/\/urgences$/);
  await expect(page.getByRole('list', { name: 'Autres services' }).getByRole('listitem')).toHaveCount(4);
  await expect(page.getByRole('heading', { name: 'Quoi dire au téléphone' })).toBeVisible();
});

test('SOS : toucher un numéro ne referme pas le panneau', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Au téléphone, l\'appui ouvre l\'appel');
  await open(page, 'light', '/pharmacies');
  await page.getByRole('button', { name: /^SOS/ }).click();
  await page.getByRole('dialog').getByRole('button', { name: /118/ }).click();
  await expect(page.getByRole('dialog').getByText(/Numéro copié|Copie impossible/)).toBeVisible();
});
