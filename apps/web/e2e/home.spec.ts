/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:30
 * @ Description: Parcours du socle et de l'accueil : recherche, secours, langue, pannes, accessibilité.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:07 (langues)
 */

import { expect, test } from '@playwright/test';
import { open, violations } from '../../../packages/ui/e2e/open-page';

for (const theme of ['light', 'dark', 'sun']) {
  for (const path of ['/', '/recherche', '/pharmacies']) {
    test(`${theme} ${path} : accessible, sans erreur ni débordement`, async ({ page }) => {
      const errors = await open(page, theme, path);
      expect(await violations(page)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }
}

test('la page arrive déjà remplie, sans attendre JavaScript', async ({ request }) => {
  const html = await (await request.get('/')).text();
  expect(html).toContain('Police et justice');
  expect(html).toContain('tel:118');
  expect(html).toContain('<title>Tes droits et les secours au Bénin · Lafia</title>');
});

test('chercher : une proposition ouvre sa page, l\'adresse ne garde pas le mot', async ({ page }) => {
  await open(page, 'light', '/');
  const field = page.getByRole('combobox', { name: 'Qu\'est-ce qui t\'arrive ?' });
  await field.fill('patron');
  await page.getByRole('option', { name: /Mon salaire/ }).click();
  await expect(page).toHaveURL(/\/citoyen\/travail\/salaire-impaye$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Mon salaire n\'est pas payé');
});

test('les propositions passent devant l\'en-tête et le panneau rouge, aucune n\'est coupée', async ({ page }) => {
  await open(page, 'light', '/');
  await page.getByRole('combobox').fill('police');
  await expect(page.getByRole('option')).toHaveCount(5);
  await page.evaluate(() => Promise.allSettled(document.getAnimations().map((animation) => animation.finished)));
  // Ce qu'un doigt toucherait vraiment au milieu de chaque proposition
  const hidden = await page.getByRole('option').evaluateAll((options) => options.filter((option) => {
    const box = option.getBoundingClientRect();
    if (box.bottom > window.innerHeight) return false;

    return !option.contains(document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2));
  }).map((option) => option.textContent));
  expect(hidden).toEqual([]);
});

test('chercher librement : les réponses, puis plus rien, puis retour', async ({ page }) => {
  const sent: string[] = [];
  page.on('request', (request) => sent.push(request.url()));
  await open(page, 'light', '/');
  await page.getByRole('combobox').fill('loyer');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/recherche$/);
  await expect(page.getByRole('heading', { name: '3 réponses' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Je loue : avance et caution' })).toBeVisible();

  await page.getByRole('combobox').fill('zzzz');
  await expect(page.getByRole('heading', { name: 'Rien pour « zzzz »' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Travail' })).toBeVisible();
  // Ce que la personne cherche ne quitte pas son téléphone
  expect(sent.filter((url) => /loyer|zzzz/.test(url))).toEqual([]);
  await page.getByRole('button', { name: 'Retour' }).click();
  await expect(page).toHaveURL(/:\d+\/$/);
});

test('SOS : à deux appuis depuis n\'importe quel écran', async ({ page }) => {
  await open(page, 'light', '/conseils');
  await page.getByRole('button', { name: /^SOS/ }).click();
  const sheet = page.getByRole('dialog');
  for (const number of ['118', '117', '112']) await expect(sheet.getByText(number)).toBeVisible();
  await sheet.getByRole('link', { name: 'Tous les numéros' }).click();
  await expect(page).toHaveURL(/\/urgences$/);
  await expect(page.getByRole('dialog')).toBeHidden();
});

test('langue : le choix reste après rechargement, et on dit que la traduction manque', async ({ page }) => {
  await open(page, 'light', '/');
  await page.getByRole('button', { name: /^Langue/ }).click();
  await page.getByRole('dialog').getByText('Dendi').click();
  await expect(page.getByText('Pas encore traduit en Dendi. Tu lis le français.')).toBeVisible();
  await page.reload();
  await expect(page.getByText('Pas encore traduit en Dendi. Tu lis le français.')).toBeVisible();
  await expect(page.getByRole('button', { name: /^Langue/ })).toContainText('Dendi');
});

test('contenu en panne : les secours et le menu restent, « Réessayer » marche', async ({ page }) => {
  await open(page, 'light', '/citoyen');
  // Une rubrique n'est pas préparée d'avance : la panne la touche
  await page.route('**/api/v1/topics/**', (route) => route.fulfill({ status: 500, body: '{}' }));
  await page.getByRole('link', { name: /^Travail/ }).click();
  await expect(page.getByText('Un souci de notre côté')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Travail');
  await expect(page.getByRole('button', { name: /^SOS/ })).toBeVisible();
  await page.unroute('**/api/v1/topics/**');
  await page.getByRole('button', { name: 'Réessayer' }).click();
  await expect(page.getByRole('link', { name: /Mon salaire/ })).toBeVisible();
});

test('API coupée après l\'ouverture : l\'accueil déjà préparé s\'affiche quand même', async ({ page }) => {
  const ready = page.waitForResponse('**/api/v1/home?*');
  await open(page, 'light', '/pharmacies');
  await ready;
  await page.route('**/api/v1/**', (route) => route.abort());
  await page.getByRole('navigation').getByRole('link', { name: 'Accueil', exact: true }).filter({ visible: true }).click();
  await expect(page.getByRole('heading', { name: 'Tes droits, par situation' })).toBeVisible();
});

test('adresse inconnue : vraie page introuvable ; les pages de travail n\'existent pas', async ({ page, request }) => {
  for (const path of ['/nimporte', '/design-system', '/design-admin', '/essai']) expect((await request.get(path)).status(), path).toBe(404);
  await page.goto('/nimporte');
  await expect(page.getByText('On ne trouve pas cette page')).toBeVisible();
});
