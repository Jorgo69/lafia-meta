/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 14:44
 * @ Description: Parcours d'affichage : carte qui se touche en entier, bouton posé dessus, lieux, étape écoutée, partie qui se déplie.
 */

import { expect, test } from '@playwright/test';
import { open, violations } from './open-page';

test('carte : un appui n\'importe où l\'ouvre, son bouton garde son action', async ({ page }) => {
  await open(page);
  const demo = page.locator('[data-demo=card]');
  await demo.getByRole('button', { name: 'Garder' }).click();
  await expect(demo.getByRole('button', { name: 'Gardée' })).toBeVisible();
  expect(new URL(page.url()).hash).toBe('');
  await demo.locator('article').click({ position: { x: 5, y: 5 } });
  await expect(page).toHaveURL(/#fiche$/);
});

test('carte et ligne au clavier : Entrée ouvre, l\'anneau entoure toute la carte', async ({ page }) => {
  await open(page);
  const card = page.locator('[data-demo=card] article');
  await page.keyboard.press('Tab');
  await card.getByRole('link').focus();
  expect(await card.evaluate((element) => getComputedStyle(element).outlineWidth)).toBe('3px');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#fiche$/);
});

test('lieu : le bouton appelle et dit qui, un horaire inconnu ne s\'affiche pas', async ({ page }) => {
  await open(page);
  const demo = page.locator('[data-demo=places]');
  await expect(demo.getByRole('link', { name: 'Appeler Pharmacie d\'exemple' })).toHaveAttribute('href', 'tel:0100000000');
  const unknown = demo.locator('article', { hasText: 'Hôpital' });
  await expect(unknown.getByText(/^(Ouvert|Fermé)$/)).toHaveCount(0);
  await expect(unknown.getByRole('link', { name: /Appeler/ })).toHaveCount(0);
});

test('fiche : l\'étape écoutée est mise en avant, la date est écrite en toutes lettres', async ({ page }) => {
  await open(page);
  const demo = page.locator('[data-demo=guide]');
  await expect(demo.locator('[aria-current=step]')).toHaveCount(0);
  await demo.getByRole('button', { name: 'Écouter' }).click();
  await expect(demo.locator('[aria-current=step]')).toContainText('Garde ton calme');
  await expect(demo.getByText('Vérifié le 31 décembre 2026')).toBeVisible();
  await expect(demo.getByText('Pas encore vérifié')).toBeVisible();
});

test('question : se déplie au clavier, reste accessible', async ({ page }) => {
  await open(page);
  const summary = page.getByText('Et si je n\'ai pas de contrat écrit ?');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByText('Ici, la réponse en quelques lignes, avec un')).toBeVisible();
  expect(await violations(page)).toEqual([]);
});

test('tout ce qui se touche fait au moins 44 px', async ({ page }) => {
  await open(page);
  const small = await page.locator('main :is(button, summary, [role=combobox], a.cover-link, a.inline-flex)').evaluateAll((elements) => elements
    .filter((element) => element.getClientRects().length > 0 && !element.closest('label'))
    .map((element) => ({ text: element.textContent?.trim() || element.getAttribute('aria-label'), box: (element.matches('.cover-link') ? element.closest('article, li')! : element).getBoundingClientRect() }))
    .filter(({ box }) => Math.min(box.width, box.height) < 43.9).map(({ text, box }) => `${text} ${box.width}×${box.height}`));
  expect(small).toEqual([]);
});

test('cartes et listes ont un contour visible, les boutons icônes sont carrés', async ({ page }) => {
  await open(page);
  for (const surface of ['[data-demo=card] article', '[data-demo=filters] ul[data-filtered]', '[data-demo=guide] details']) {
    expect(await page.locator(surface).first().evaluate((element) => parseFloat(getComputedStyle(element).borderTopWidth)), surface).toBeGreaterThanOrEqual(1);
  }
  const box = await page.locator('#commandes').getByRole('button', { name: 'Partager' }).first().boundingBox();
  expect(box?.width).toBe(box?.height);
});

test('petit écran : un badge passe sous le titre au lieu de l\'écraser', async ({ page }) => {
  await open(page);
  await page.setViewportSize({ width: 320, height: 740 });
  const row = page.locator('#cartes li', { hasText: 'Un agent me demande de l\'argent' });
  const title = await row.getByRole('link').boundingBox();
  const badge = await row.getByText('Nouveau').boundingBox();
  expect(badge!.y).toBeGreaterThanOrEqual(title!.y + title!.height);
});
