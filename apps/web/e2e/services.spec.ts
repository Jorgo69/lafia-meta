/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 20:10
 * @ Description: Services du quotidien : codes USSD, pharmacies, conseils.
 */

import { expect, test } from '@playwright/test';
import { open, violations } from '../../../packages/ui/e2e/open-page';

for (const theme of ['light', 'dark', 'sun']) {
  for (const path of ['/ussd', '/pharmacies', '/conseils']) {
    test(`${theme} ${path} : accessible, sans erreur ni débordement`, async ({ page }) => {
      const errors = await open(page, theme, path);
      expect(await violations(page)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }
}

test('codes : mon réseau est retenu, et les codes changent avec lui', async ({ page }) => {
  await open(page, 'light', '/ussd');
  await expect(page.getByText('*880#')).toBeVisible();
  await page.getByRole('radio', { name: 'Moov' }).click();
  await expect(page.getByText('*855#')).toBeVisible();
  await expect(page.getByText('*880#')).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole('radio', { name: 'Moov' })).toBeChecked();
  await expect(page.getByText('codes à confirmer')).toBeVisible();
});

test('un code s\'écrit dans le téléphone Android ; ailleurs il se copie', async ({ page }, info) => {
  await open(page, 'light', '/ussd');
  const row = page.getByRole('list', { name: 'Mobile Money' });
  if (info.project.name === 'petit-android') {
    // Le # doit être codé, sinon le téléphone le perd
    await expect(row.getByRole('link')).toHaveAttribute('href', 'tel:*880%23');
    await expect(page.getByRole('link', { name: /Recharger/ })).toHaveAttribute('href', 'tel:*126*');
  } else {
    await expect(row.getByRole('button')).toContainText('Copier le code');
  }
});

test('pharmacies : ma commune, puis un nom cherché partout, puis toute la liste', async ({ page }) => {
  await open(page, 'light', '/pharmacies');
  const cards = page.locator('main article');
  await expect(page.getByRole('heading', { name: '177 pharmacies' })).toBeVisible();
  await expect(cards).toHaveCount(20);
  await page.getByRole('button', { name: 'Voir plus' }).click();
  await expect(cards).toHaveCount(40);

  await page.getByRole('combobox', { name: 'Ta commune' }).click();
  await page.getByRole('option', { name: /Parakou/ }).click();
  await expect(page.getByRole('heading', { name: '7 pharmacies' })).toBeVisible();
  await page.reload();
  await expect(cards).toHaveCount(7);

  // Un nom se trouve même hors de la commune choisie, sans les accents
  await page.getByLabel('Chercher une pharmacie').first().fill('segbeya');
  await expect(page.getByRole('heading', { name: '1 pharmacie', exact: true })).toBeVisible();
  await expect(cards.getByRole('link', { name: /Appeler/ })).toHaveAttribute('href', 'tel:0195846915');
  await page.getByLabel('Chercher une pharmacie').first().fill('zzzz');
  await expect(page.getByText('Rien pour « zzzz »')).toBeVisible();
});

test('pharmacies : une commune sans liste, choisie pour les pompiers, montre tout', async ({ page, context, baseURL }) => {
  await context.addCookies([{ name: 'lafia-commune', value: 'Cococodji', url: baseURL ?? '' }]);
  await open(page, 'light', '/pharmacies');
  await expect(page.getByRole('heading', { name: '177 pharmacies' })).toBeVisible();
});

test('conseils : le thème trie, un conseil se déplie et mène plus loin', async ({ page }) => {
  await open(page, 'light', '/conseils');
  const tips = page.locator('main details');
  await expect(tips).toHaveCount(10);
  await page.getByRole('button', { name: 'Maison' }).click();
  await expect(tips).toHaveCount(3);
  await page.getByText('Ça sent le gaz').click();
  await page.locator('main').getByRole('link', { name: 'Voir les numéros d\'urgence' }).filter({ visible: true }).click();
  await expect(page).toHaveURL(/\/urgences$/);
});
