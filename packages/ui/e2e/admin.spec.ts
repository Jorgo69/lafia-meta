/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:10
 * @ Description: Parcours de l'admin : tableau, éditeur de blocs, traductions, au téléphone et sur grand écran.
 */

import { expect, test, type Page } from '@playwright/test';
import { open, violations } from './open-page';

const visit = (page: Page, theme = 'light'): Promise<string[]> => open(page, theme, '/design-admin');
const demo = (page: Page, name: string) => page.locator(`[data-demo="${name}"]`);
/** Noms des blocs, dans l'ordre affiché. */
const order = (page: Page): Promise<string[]> => demo(page, 'editor').locator('li:has([data-grip])').evaluateAll((items) => items.map((item) => item.querySelector('p')?.textContent ?? ''));
const wide = (page: Page): boolean => (page.viewportSize()?.width ?? 0) >= 1024;

for (const theme of ['light', 'dark', 'sun']) {
  test(`${theme} : admin accessible, sans erreur ni débordement`, async ({ page }) => {
    const errors = await visit(page, theme);
    // Formulaires ouverts et lignes choisies : ils comptent aussi
    await demo(page, 'editor').getByRole('button', { name: 'Modifier Étapes' }).click();
    await demo(page, 'table').getByRole('checkbox', { name: /^Choisir Porter plainte/ }).click();
    expect(await violations(page)).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test('cibles d\'au moins 44 px, même à 320 px de large', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await visit(page);
  await demo(page, 'editor').getByRole('button', { name: 'Modifier Étapes' }).click();
  // Une case se touche par toute son étiquette, plus grande que le carré dessiné
  const small = await page.locator('main button:visible').evaluateAll((buttons) => buttons.map((button) => ({ name: button.getAttribute('aria-label') ?? button.textContent, box: (button.closest('label') ?? button).getBoundingClientRect() })).filter(({ box }) => Math.min(box.width, box.height) < 43.9).map(({ name }) => name));
  expect(small).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});

test('tableau : trier, tourner la page, choisir, agir', async ({ page }) => {
  await visit(page);
  const table = demo(page, 'table');
  const first = () => table.getByRole('link').first();
  await expect(first()).toHaveText('La police m\'arrête sur la route');
  const sort = table.getByRole('button', { name: /Lectures/ });
  await sort.click();
  await sort.click();
  await expect(first()).toHaveText('Arnaque Mobile Money');
  if (wide(page)) await expect(table.getByRole('columnheader', { name: 'Lectures' })).toHaveAttribute('aria-sort', 'descending');

  await table.getByRole('checkbox', { name: 'Choisir Arnaque Mobile Money' }).click();
  await expect(table.getByText('Choix : 1')).toBeVisible();
  // Le choix tient quand on change de page
  await table.getByRole('button', { name: 'Page suivante' }).click();
  await expect(table.getByText('6 à 10 sur 12')).toBeVisible();
  await expect(table.getByText('Choix : 1')).toBeVisible();
  if (wide(page)) {
    await table.getByRole('checkbox', { name: 'Tout choisir sur cette page' }).click();
    await expect(table.getByText('Choix : 6')).toBeVisible();
  }
  await table.getByRole('button', { name: 'Envoyer en relecture' }).click();
  await expect(page.getByText(/^Envoi en relecture : \d\.$/)).toBeVisible();
  await expect(table.getByText(/^Choix/)).toBeHidden();
});

test('tableau : toute la ligne ouvre la fiche, la case non', async ({ page }) => {
  await visit(page);
  const table = demo(page, 'table');
  await table.getByRole('checkbox', { name: 'Choisir Porter plainte' }).click();
  await expect(page).toHaveURL(/design-admin/);
  await table.getByText('30 décembre 2026').filter({ visible: true }).click();
  await expect(page).toHaveURL(/essai\/citoyen\/route/);
});

test('blocs : monter et descendre au clavier garde le curseur sur le bouton', async ({ page }) => {
  await visit(page);
  expect(await order(page)).toEqual(['Étapes', 'Encadré', 'À faire, à éviter']);
  const down = demo(page, 'editor').getByRole('button', { name: 'Descendre Étapes' });
  await down.focus();
  await page.keyboard.press('Enter');
  expect(await order(page)).toEqual(['Encadré', 'Étapes', 'À faire, à éviter']);
  await expect(down).toBeFocused();
  await expect(page.getByText('Étapes : place 2 sur 3.')).toBeAttached();
  await page.keyboard.press('Enter');
  expect(await order(page)).toEqual(['Encadré', 'À faire, à éviter', 'Étapes']);
  await expect(down).toBeFocused();
});

test('blocs : tirer par la poignée change l\'ordre', async ({ page }) => {
  await page.setViewportSize({ width: page.viewportSize()?.width ?? 1280, height: 900 });
  await visit(page);
  const list = demo(page, 'editor').locator('ol:has([data-grip])');
  await list.evaluate((element) => element.scrollIntoView({ block: 'center' }));
  const grip = await list.locator('[data-grip]').first().boundingBox();
  const second = await list.locator('> li').nth(1).boundingBox();
  if (!grip || !second) throw new Error('Blocs introuvables');
  await page.mouse.move(grip.x + grip.width / 2, grip.y + grip.height / 2);
  await page.mouse.down();
  await page.mouse.move(grip.x + grip.width / 2, second.y + second.height / 2 + 5, { steps: 8 });
  await page.mouse.up();
  expect((await order(page)).slice(0, 2)).toEqual(['Encadré', 'Étapes']);
  // Le geste est fini : bouger la souris ne déplace plus rien
  await page.mouse.move(grip.x, grip.y);
  expect((await order(page)).slice(0, 2)).toEqual(['Encadré', 'Étapes']);
});

test('blocs : la copie ne touche pas l\'original, « Annuler » remet un bloc retiré', async ({ page }) => {
  await visit(page);
  const editor = demo(page, 'editor');
  await editor.getByRole('button', { name: 'Copier le bloc Encadré' }).click();
  expect(await order(page)).toEqual(['Étapes', 'Encadré', 'Encadré', 'À faire, à éviter']);
  await editor.getByRole('button', { name: 'Modifier Encadré' }).nth(1).click();
  await editor.getByLabel('Titre').fill('Copie');
  await expect(demo(page, 'preview').getByText('Ce que dit la loi')).toHaveCount(1);

  await editor.getByRole('button', { name: 'Retirer Étapes' }).click();
  expect(await order(page)).toEqual(['Encadré', 'Encadré', 'À faire, à éviter']);
  await page.getByRole('button', { name: 'Annuler' }).click();
  expect((await order(page))[0]).toBe('Étapes');
});

test('publier : bloqué sans source, on ajoute la source, ça part', async ({ page }) => {
  await visit(page);
  const editor = demo(page, 'editor');
  const publish = editor.getByRole('button', { name: 'Publier' });
  await expect(publish).toHaveAttribute('aria-disabled', 'true');
  await expect(editor.getByText(/ajoute un bloc «.Source.»/)).toBeVisible();
  await expect(editor.getByText('Tout est enregistré')).toBeVisible();

  await editor.getByRole('button', { name: 'Ajouter un bloc' }).click();
  await page.getByRole('dialog').getByRole('button', { name: /^Source/ }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(editor.getByText('À compléter', { exact: true })).toBeVisible();
  await editor.getByLabel('Titre du texte officiel').fill('Code de procédure pénale');
  await expect(demo(page, 'preview').getByText('Code de procédure pénale')).toBeVisible();
  await expect(editor.getByText('Pas encore enregistré')).toBeVisible();

  await publish.click();
  await expect(editor.getByText('Tout est enregistré')).toBeVisible();
  await expect(editor.locator('[data-savebar]').getByText('Publié').first()).toBeVisible();
});

test('aperçu : du HTML écrit dans un bloc reste du texte', async ({ page }) => {
  await visit(page);
  const editor = demo(page, 'editor');
  await editor.getByRole('button', { name: 'Modifier Encadré' }).click();
  await editor.getByLabel('Texte', { exact: true }).fill('<img src=x onerror=alert(1)>');
  await expect(demo(page, 'preview').getByText('<img src=x onerror=alert(1)>')).toBeVisible();
  await expect(demo(page, 'preview').locator('img')).toHaveCount(0);
});

test('traduction : la lettre va au curseur, puis on valide', async ({ page }) => {
  await visit(page);
  const card = demo(page, 'translations').getByRole('article').first();
  const field = card.getByRole('textbox');
  await expect(card.getByText('Manquant')).toBeVisible();
  await expect(card.getByRole('button', { name: 'Valider' })).toHaveAttribute('aria-disabled', 'true');
  await field.fill('ab');
  await field.evaluate((element: HTMLTextAreaElement) => element.setSelectionRange(1, 1));
  await card.getByRole('button', { name: 'ɔ', exact: true }).click();
  await card.getByRole('button', { name: '◌\u0301' }).click();
  await expect(field).toHaveValue('aɔ\u0301b');
  await expect(field).toBeFocused();
  await expect(card.getByText('Brouillon')).toBeVisible();
  await card.getByRole('button', { name: 'Valider' }).click();
  await expect(card.getByText('Validé', { exact: true }).first()).toBeVisible();
  await expect(page.getByRole('progressbar', { name: 'Fon' })).toHaveAttribute('aria-valuenow', '2');
});

test('traduction : l\'original a changé, on le dit', async ({ page }) => {
  await visit(page);
  const card = demo(page, 'translations').getByRole('article').nth(1);
  await expect(card.getByText('À revoir')).toBeVisible();
  await expect(card.getByText('Le texte d\'origine a changé.', { exact: false })).toBeVisible();
});
