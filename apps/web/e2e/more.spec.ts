/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:00
 * @ Description: Page « Plus » : réglages, fiches gardées, tout effacer, pages d'information.
 */

import { expect, test, type Page } from '@playwright/test';
import { open, violations } from '../../../packages/ui/e2e/open-page';

const GUIDE = '/citoyen/maison-terrain/louer';

/** Garde la fiche « Je loue », puis attend que le bouton le dise. */
async function keepGuide(page: Page): Promise<void> {
  await open(page, 'light', GUIDE);
  await page.getByRole('button', { name: 'Garder', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Gardée' })).toBeVisible();
}

for (const theme of ['light', 'dark', 'sun']) {
  for (const path of ['/plus', '/plus/fiches', '/plus/a-propos', '/plus/vie-privee', '/plus/mentions-legales']) {
    test(`${theme} ${path} : accessible, sans erreur ni débordement`, async ({ page }) => {
      const errors = await open(page, theme, path);
      expect(await violations(page)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }
}

test('affichage : le choix retenu est bien celui qui est coché', async ({ page }) => {
  await open(page, 'dark', '/plus');
  await expect(page.getByRole('radio', { name: 'Sombre' })).toBeChecked();
  await page.getByRole('radio', { name: 'Plein soleil' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'sun');
  await page.reload();
  await expect(page.getByRole('radio', { name: 'Plein soleil' })).toBeChecked();
});

test('affichage : aucun texte ne sort de son bouton', async ({ page }) => {
  await open(page, 'sun', '/plus');
  const cut = await page.getByRole('radio').evaluateAll((items) => items.filter((item) => item.scrollWidth > item.clientWidth).map((item) => item.textContent));
  expect(cut).toEqual([]);
});

test('garder une fiche, la retrouver, l\'ouvrir, la retirer', async ({ page }) => {
  const sent: string[] = [];
  page.on('request', (request) => sent.push(`${request.url()} ${request.postData() ?? ''} ${request.headers().cookie ?? ''}`));
  await keepGuide(page);
  await page.goto('/plus');
  await page.getByRole('link', { name: 'Fiches gardées' }).click();
  await page.getByRole('link', { name: 'Je loue : avance et caution' }).click();
  await expect(page).toHaveURL(new RegExp(`${GUIDE}$`));
  await expect(page.getByRole('button', { name: 'Gardée' })).toBeVisible();
  await page.goBack();
  await page.getByRole('button', { name: /^Retirer/ }).click();
  await expect(page.getByText('Aucune fiche gardée')).toBeVisible();
  // La liste ne part jamais vers le serveur
  expect(sent.filter((line) => line.includes('lafia.fiches'))).toEqual([]);
});

test('une fiche sensible ne se garde pas', async ({ page }) => {
  await open(page, 'light', '/citoyen/famille-violences/viol');
  await expect(page.getByRole('button', { name: 'Quitter vite cette page' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Garder', exact: true })).toHaveCount(0);
});

test('effacer mes traces : plus rien ne reste, après confirmation', async ({ page, context }) => {
  await keepGuide(page);
  await page.goto('/ussd');
  await page.getByRole('radio', { name: 'Moov' }).click();
  await page.goto('/plus');
  await expect(page.getByText('1 fiche', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Effacer mes traces' }).click();
  await page.getByRole('button', { name: 'Annuler' }).click();
  await expect(page.getByText('1 fiche', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Effacer mes traces' }).click();
  await page.getByRole('button', { name: 'Tout effacer' }).click();
  await expect(page.getByText('Aucune fiche gardée')).toBeVisible();
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual([]);
  await expect.poll(async () => (await context.cookies()).filter((cookie) => ['lafia-commune', 'lafia-network'].includes(cookie.name))).toEqual([]);
});
