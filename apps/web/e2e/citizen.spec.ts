/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 18:20
 * @ Description: Parcours de 229 Citoyen : rubriques, fiches, sortie rapide, lois, partage.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 20:10 (écrans, lot D)
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 19:36 (lot F)
 */

import { expect, test } from '@playwright/test';
import { open, violations } from '../../../packages/ui/e2e/open-page';

const GUIDE = '/citoyen/police-justice/controle-route';

for (const theme of ['light', 'dark', 'sun']) {
  for (const path of ['/citoyen', '/citoyen/lois', '/citoyen/travail', GUIDE, '/citoyen/famille-violences/viol']) {
    test(`${theme} ${path} : accessible, sans erreur ni débordement`, async ({ page }) => {
      const errors = await open(page, theme, path);
      expect(await violations(page)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }
}

test('de la rubrique à la fiche, puis retour', async ({ page }) => {
  await open(page, 'light', '/citoyen');
  await page.getByRole('link', { name: /Police et justice/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Police et justice');
  await page.getByRole('link', { name: /La police m'arrête/ }).click();
  await expect(page.getByRole('heading', { name: 'Quoi faire' })).toBeVisible();
  await expect(page.getByText('Fiche d\'essai : un juriste doit encore la vérifier.')).toBeVisible();
  await page.getByRole('button', { name: 'Retour' }).click();
  await expect(page).toHaveURL(/\/citoyen\/police-justice$/);
});

test('une fiche arrive déjà remplie, avec son titre pour le partage', async ({ request }) => {
  const html = await (await request.get(GUIDE)).text();
  expect(html).toContain('il doit te donner un reçu');
  expect(html).toMatch(/<meta property="og:title" content="La police m/);
});

test('fiche sensible : les numéros se voient, et on part sans laisser la fiche derrière', async ({ page }) => {
  await page.route('https://www.google.com/**', (route) => route.fulfill({ contentType: 'text/html; charset=utf-8', body: '<h1>Autre page</h1>' }));
  await open(page, 'light', '/citoyen/famille-violences');
  await page.getByRole('link', { name: /J'ai été violée/ }).click();
  await expect(page.getByRole('heading', { name: 'Qui appeler' })).toBeInViewport();
  await page.getByRole('button', { name: 'Quitter vite cette page' }).click();
  await expect(page.getByRole('heading', { name: 'Autre page' })).toBeVisible();
  await page.goBack();
  await expect(page).not.toHaveURL(/\/viol$/);
});

test('fiche ou rubrique inconnue, ou rangée ailleurs : introuvable', async ({ request }) => {
  for (const path of ['/citoyen/nimporte', '/citoyen/travail/nimporte', '/citoyen/travail/louer']) expect((await request.get(path)).status(), path).toBe(404);
});
