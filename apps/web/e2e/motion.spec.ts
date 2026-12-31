/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 18:20
 * @ Description: Passage d'un écran à l'autre : le menu ne se refait pas, le mouvement va dans le bon sens, sans attente.
 */

import { expect, test, type Page } from '@playwright/test';
import { open } from '../../../packages/ui/e2e/open-page';

/** Sens du dernier mouvement. */
const move = (page: Page) => page.evaluate(() => document.documentElement.dataset.move);
const tab = (page: Page, name: string) => page.getByRole('navigation').getByRole('link', { name, exact: true }).filter({ visible: true });

test('le menu reste le même et le sens du mouvement suit la personne', async ({ page }) => {
  await open(page, 'light', '/');
  await page.evaluate(() => document.querySelectorAll('nav').forEach((nav) => { nav.dataset.kept = 'yes'; }));

  await tab(page, '229 Citoyen').click();
  await expect(page).toHaveURL(/\/citoyen$/);
  expect(await move(page)).toBe('switch');

  await page.getByRole('link', { name: /^Travail/ }).click();
  await expect(page).toHaveURL(/\/travail$/);
  expect(await move(page)).toBe('forward');

  await page.goBack();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tes droits, par situation');
  expect(await move(page)).toBe('back');

  // Juste après un retour, le menu ne doit pas repartir en arrière
  await tab(page, 'Codes USSD').click();
  await expect(page).toHaveURL(/\/ussd$/);
  expect(await move(page)).toBe('switch');
  expect(await page.evaluate(() => [...document.querySelectorAll('nav')].filter((nav) => nav.dataset.kept).length)).toBeGreaterThan(0);
});

test('mouvements réduits : le changement est immédiat', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, 'light', '/');
  await tab(page, '229 Citoyen').click();
  await expect(page).toHaveURL(/\/citoyen$/);
  expect(await page.evaluate(() => document.getAnimations().filter((item) => (item.effect as KeyframeEffect | null)?.pseudoElement?.startsWith('::view-transition')).length)).toBe(0);
});
