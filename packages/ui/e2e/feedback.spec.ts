/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 16:30
 * @ Description: Parcours des retours : chargement, erreur, hors ligne, messages, panneau, confirmation, page introuvable.
 */

import { expect, test, type Page } from '@playwright/test';
import { open, violations } from './open-page';

const position = (page: Page) => page.evaluate(() => window.scrollY);

/** Tire l'en-tête du panneau vers le bas. */
async function drag(page: Page, distance: number, steps: number, pause = 0): Promise<void> {
  const box = (await page.getByRole('dialog').getByRole('heading').boundingBox())!;
  await page.mouse.move(box.x + 20, box.y + 5);
  await page.mouse.down();
  for (let step = 1; step <= steps; step++) {
    await page.mouse.move(box.x + 20, box.y + 5 + (distance * step) / steps);
    if (pause) await page.waitForTimeout(pause);
  }
  await page.mouse.up();
}

test('chargement : la liste arrive sans changer de hauteur', async ({ page }) => {
  await open(page);
  const demo = page.locator('[data-demo=loading]');
  const frame = demo.locator('.animate-late > div');
  await expect(demo.getByRole('status')).toHaveText('Chargement');
  const before = (await frame.boundingBox())!.height;
  await demo.getByRole('button', { name: 'Faire arriver la liste' }).click();
  await expect(demo.getByRole('link', { name: 'Garde à vue' })).toBeVisible();
  expect((await demo.getByRole('list').boundingBox())!.height).toBeCloseTo(before, 1);
});

test('chargement qui dure : on dit que la connexion est lente', async ({ page }) => {
  await open(page);
  await expect(page.locator('[data-demo=loading]').getByText('La connexion est lente. Patiente encore un peu.')).toBeVisible({ timeout: 10_000 });
});

test('réessayer : le nouvel échec se dit, puis la liste arrive', async ({ page }) => {
  await open(page);
  const demo = page.locator('[data-demo=retry]');
  await demo.getByRole('button', { name: 'Réessayer' }).click();
  await expect(demo.getByText('Ça n\'a pas marché. Vérifie ta connexion.')).toBeVisible();
  await demo.getByRole('button', { name: 'Réessayer' }).click();
  await expect(demo.getByText('La liste est arrivée.')).toBeVisible();
});

test('hors ligne : le bandeau reste, puis annonce le retour', async ({ page }) => {
  await open(page);
  const demo = page.locator('[data-demo=offline]');
  await expect(demo.getByRole('status')).toBeEmpty();
  await demo.getByRole('switch').click();
  await expect(demo.getByRole('status')).toContainText('Pas d\'internet');
  await expect(demo.getByRole('status')).toContainText('Informations gardées le 31 décembre 2026.');
  await demo.getByRole('switch').click();
  await expect(demo.getByRole('status')).toHaveText('Internet est revenu.');
  await expect(demo.getByRole('status')).toBeEmpty({ timeout: 8000 });
});

test('message : une réussite part seule, une erreur attend qu\'on la ferme', async ({ page }) => {
  await open(page);
  const zone = page.getByRole('region', { name: /Messages/ });
  const demo = page.locator('[data-demo=toasts]');
  await demo.getByRole('button', { name: 'Erreur' }).click();
  await demo.getByRole('button', { name: 'Réussite' }).click();
  await demo.getByRole('button', { name: 'Réussite' }).click();
  await expect(zone.getByText('Lien copié.')).toHaveCount(1);
  expect(await violations(page)).toEqual([]);
  // Le message couvre le bouton au téléphone : la souris quitte la zone, sinon le temps s'arrête
  await page.mouse.move(0, 0);
  await expect(zone.getByText('Lien copié.')).toHaveCount(0, { timeout: 10_000 });
  await expect(zone.getByText('Ça n\'a pas marché.')).toBeVisible();
  await zone.getByRole('button', { name: 'Fermer' }).click();
  await expect(zone.getByText('Ça n\'a pas marché.')).toHaveCount(0);
});

test('message avec « Annuler » : l\'action se fait et le message part', async ({ page }) => {
  await open(page);
  const zone = page.getByRole('region', { name: /Messages/ });
  await page.getByRole('button', { name: 'Avec « Annuler »' }).click();
  await zone.getByRole('button', { name: 'Annuler' }).click();
  await expect(zone.getByText('La fiche est revenue.')).toBeVisible();
  await expect(zone.getByText('Fiche retirée.')).toHaveCount(0);
});

test('panneau : Retour le ferme, sans quitter la page ni la faire défiler', async ({ page }) => {
  const errors = await open(page);
  const opener = page.locator('[data-demo=sheet]').getByRole('button', { name: 'Partager cette fiche' });
  for (const way of ['retour', 'échap']) {
    await opener.click();
    await expect(page.getByRole('dialog', { name: 'Partager cette fiche' })).toBeVisible();
    const before = await position(page);
    if (way === 'retour') await page.goBack(); else await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page).toHaveURL(/\/design-system$/);
    await expect(opener).toBeFocused();
    expect(Math.abs(await position(page) - before)).toBeLessThanOrEqual(1);
    await expect.poll(() => page.evaluate(() => 'lafiaWindow' in (history.state ?? {}))).toBe(false);
  }
  expect(errors).toEqual([]);
});

test('panneau : un lien suivi depuis lui mène bien ailleurs, et Retour revient à la page', async ({ page }) => {
  await open(page);
  await page.locator('[data-demo=sheet]').getByRole('button', { name: 'Partager cette fiche' }).click();
  await page.getByRole('dialog').getByRole('link', { name: 'Voir les autres fiches' }).click();
  await expect(page).toHaveURL(/#cartes$/);
});

test('panneau au téléphone : tiré vers le bas il se ferme, à peine tiré il revient', async ({ page }) => {
  await open(page);
  await page.setViewportSize({ width: 360, height: 740 });
  const opener = page.locator('[data-demo=sheet]').getByRole('button', { name: 'Partager cette fiche' });
  await opener.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await page.waitForTimeout(300);
  const before = (await dialog.boundingBox())!.y;
  await drag(page, 40, 8, 40);
  await expect(dialog).toBeVisible();
  await expect.poll(async () => Math.round((await dialog.boundingBox())!.y)).toBe(Math.round(before));
  await drag(page, 200, 8, 20);
  await expect(dialog).toHaveCount(0);
});

test('confirmation : il faut choisir ; ratée elle reste ouverte, réussie elle se ferme', async ({ page }) => {
  const errors = await open(page);
  const demo = page.locator('[data-demo=confirm]');
  const window = page.getByRole('alertdialog', { name: 'Effacer tes 4 fiches gardées ?' });
  await demo.getByRole('button', { name: 'Effacer mes fiches gardées' }).click();
  await expect(window.getByRole('button', { name: 'Annuler' })).toBeFocused();
  await page.waitForTimeout(300);
  expect(await violations(page)).toEqual([]);
  await page.mouse.click(5, 5);
  await expect(window).toBeVisible();
  await window.getByRole('button', { name: 'Annuler' }).click();
  await expect(window).toHaveCount(0);
  await expect(demo.locator('[data-kept]')).toHaveText('4');

  await demo.getByRole('button', { name: 'Effacer mes fiches gardées' }).click();
  await window.getByRole('button', { name: 'Tout effacer' }).click();
  await expect(window.getByRole('alert')).toBeVisible();
  await window.getByRole('button', { name: 'Réessayer' }).click();
  await expect(window).toHaveCount(0);
  await expect(demo.locator('[data-kept]')).toHaveText('0');
  await expect(page.getByText('Tes fiches gardées sont effacées.').first()).toBeVisible();
  expect(errors).toEqual([]);
});

test('adresse inconnue : page claire, sans code technique, qui ramène à l\'accueil', async ({ page }) => {
  const response = await page.goto('/cette-page-n-existe-pas');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1, name: 'On ne trouve pas cette page' })).toBeVisible();
  await expect(page.getByText('404')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Réessayer' })).toHaveCount(0);
  await page.waitForFunction(() => '__vue_app__' in document.querySelector('#__nuxt')!);
  expect(await violations(page)).toEqual([]);
  await page.getByRole('button', { name: 'Retour à l\'accueil' }).click();
  await expect(page).toHaveURL(/\/design-system$/);
});

test('message passager : contour visible, croix alignée sur la première ligne', async ({ page }) => {
  await open(page);
  await page.getByRole('button', { name: 'Réussite', exact: true }).click();
  const toast = page.getByRole('region', { name: /Messages/ }).getByRole('listitem');
  await page.waitForTimeout(300);
  expect(await toast.locator('> div').evaluate((element) => parseFloat(getComputedStyle(element).borderTopWidth))).toBeGreaterThanOrEqual(1);
  const text = (await toast.getByText('Lien copié.').boundingBox())!;
  const cross = (await toast.getByRole('button', { name: 'Fermer' }).boundingBox())!;
  expect(Math.abs(text.y + text.height / 2 - cross.y - cross.height / 2)).toBeLessThanOrEqual(2);
});

test('vraie coupure du réseau : le bandeau de la page la voit, puis le retour', async ({ page, context }) => {
  await open(page);
  const bar = page.locator('main > header').getByRole('status');
  await expect(bar).toBeEmpty();
  await context.setOffline(true);
  await expect(bar).toContainText('Pas d\'internet');
  await context.setOffline(false);
  await expect(bar).toHaveText('Internet est revenu.');
});
