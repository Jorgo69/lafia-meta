/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Chaque écran de l'admin : accessible dans les trois modes, sans erreur, sans débordement, rien sous le menu.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:07 (langues)
 */

import { expect, test } from '@playwright/test';
import { open, violations } from '../../../packages/ui/e2e/open-page';

const SCREENS = ['/', '/contenus', '/contenus/guide', '/contenus/emergency-number', '/contenus/home', '/contenus/theme', '/contenus/texts', '/contenus/tip/nouveau', '/traductions', '/traductions/fon', '/traductions/ar', '/propositions', '/lois', '/plus', '/mot-de-passe', '/equipe', '/equipe/personnes/nouveau', '/equipe/roles/nouveau'];

for (const path of SCREENS) {
  test(`${path} : accessible, sans erreur ni débordement`, async ({ page }) => {
    const errors = await open(page, 'light', path);
    // Recharger pendant qu'une police arrive l'interrompt, et Firefox l'écrit comme une erreur
    await page.waitForLoadState('networkidle');
    for (const theme of ['light', 'dark', 'sun']) {
      await page.evaluate((value) => { localStorage.setItem('lafia.theme', value); }, theme);
      await page.reload();
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await page.waitForLoadState('networkidle');
      expect(await violations(page), theme).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), theme).toBeLessThanOrEqual(0);
    }
    expect(errors).toEqual([]);
  });
}

test('enregistrer et publier restent sous le doigt, jamais sous le menu', async ({ page }) => {
  await open(page, 'light', '/contenus/home');
  for (const name of ['Enregistrer', 'Publier']) {
    const button = page.getByRole('button', { name, exact: true });
    await expect(button).toBeVisible();
    // Ce qu'un doigt toucherait, une fois le glissement entre deux pages fini
    await expect.poll(() => button.evaluate((element) => {
      const box = element.getBoundingClientRect();

      return element.contains(document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2));
    })).toBe(true);
  }
});

test('une adresse inconnue le dit, et propose de revenir', async ({ page }) => {
  await page.goto('/contenus/nimporte');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Retour à l\'accueil' })).toBeVisible();
});
