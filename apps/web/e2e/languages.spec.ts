/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 22:06
 * @ Description: Langues : arabe de droite à gauche, traductions pas relues avec le français à côté, langue pas commencée.
 */

import type { BrowserContext, Page } from '@playwright/test';
import { expect, test } from '@playwright/test';
import { open, violations } from '../../../packages/ui/e2e/open-page';

const GUIDE = '/citoyen/travail/salaire-impaye';
const PATHS = ['/', '/urgences', GUIDE, '/conseils', '/ussd', '/pharmacies', '/plus', '/plus/vie-privee', '/plus/aider'];

/** Ouvre une page dans une langue déjà choisie. */
async function openIn(page: Page, context: BrowserContext, baseURL: string | undefined, language: string, path: string): Promise<string[]> {
  await context.addCookies([{ name: 'lafia-langue', value: language, url: baseURL ?? '' }]);

  return open(page, 'light', path);
}

for (const [language, direction] of [['en', 'ltr'], ['ar', 'rtl'], ['ddn', 'ltr']] as const) {
  for (const path of PATHS) {
    test(`${language} ${path} : accessible, dans le bon sens, sans débordement`, async ({ page, context, baseURL }) => {
      const errors = await openIn(page, context, baseURL, language, path);
      await expect(page.locator('html')).toHaveAttribute('dir', direction);
      expect(await violations(page)).toEqual([]);
      // En arabe, le débordement part à gauche : la largeur le montre dans les deux sens
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }
}

test('les sept langues se choisissent, avec leur avancement', async ({ page }) => {
  await open(page, 'light', '/');
  await page.getByRole('button', { name: /^Langue/ }).click();
  const dialog = page.getByRole('dialog');
  for (const name of ['Français', 'Fɔngbè', 'English', 'العربية', 'Yorùbá', 'Dendi', 'Baatɔnum']) await expect(dialog.getByRole('option', { name })).toBeVisible();
  await expect(dialog.getByRole('option', { name: /En cours, \d+ %/ }).first()).toBeVisible();
  await dialog.getByText('العربية').click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
});

test('un numéro d\'urgence reste écrit de gauche à droite en arabe', async ({ page, context, baseURL }) => {
  await openIn(page, context, baseURL, 'ar', '/urgences');
  // Au téléphone, une ligne appelle ; à l'ordinateur, elle copie
  const line = page.getByRole('main').locator('a, button').filter({ hasText: '117' }).first();
  await expect(line).toBeVisible();
  await expect(line.locator('bdi, [dir="ltr"]').filter({ hasText: '117' }).first()).toBeAttached();
});

test('fiche pas relue : le français est à côté, et se cache', async ({ page, context, baseURL }) => {
  await openIn(page, context, baseURL, 'en', GUIDE);
  await expect(page.getByText('Translation not reviewed yet. If in doubt, read the French.')).toBeVisible();
  const french = page.getByRole('main').locator('[lang="fr"]');
  await expect(french.first()).toBeVisible();
  await page.getByRole('button', { name: 'Hide the French' }).click();
  await expect(french).toHaveCount(0);
  await page.getByRole('button', { name: 'Show the French' }).click();
  await expect(french.first()).toBeVisible();
});

test('en français, aucun texte en double', async ({ page }) => {
  await open(page, 'light', GUIDE);
  await expect(page.getByText('En français', { exact: true })).toHaveCount(0);
});
