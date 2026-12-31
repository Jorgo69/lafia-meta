/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:00
 * @ Description: Parcours de navigation : barre du bas ou menu à gauche, retour, langue, messages au-dessus de la barre, accès direct au contenu.
 */

import { expect, test, type Page } from '@playwright/test';
import { violations } from './open-page';

/** Ouvre un écran d'essai et attend que Vue ait pris la main. */
async function visit(page: Page, path = '', theme = 'light'): Promise<string[]> {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error' || /hydration/i.test(message.text())) errors.push(message.text()); });
  await page.addInitScript((value) => localStorage.setItem('lafia.theme', value), theme);
  await page.goto(`/essai${path}`);
  await page.waitForFunction(() => '__vue_app__' in document.querySelector('#__nuxt')!);

  return errors;
}

/** Menu affiché : l'autre existe dans la page, mais caché. */
const menu = (page: Page) => page.getByRole('navigation', { name: 'Menu principal' });

for (const theme of ['light', 'dark', 'sun']) {
  // Un test par écran : enchaînés, Safari compterait comme erreurs les requêtes coupées par l'écran suivant
  for (const path of ['', '/citoyen/route', '/plus']) {
    test(`${theme} /essai${path} : accessible, sans erreur ni débordement`, async ({ page }) => {
      const errors = await visit(page, path, theme);
      expect(await violations(page)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }
}

test('un seul menu à la fois : en bas au téléphone, à gauche sur grand écran', async ({ page }) => {
  await visit(page);
  for (const [width, height] of [[320, 640], [390, 844], [768, 1024], [1024, 768], [1440, 900]] as const) {
    await page.setViewportSize({ width, height });
    await expect(menu(page)).toHaveCount(1);
    const box = (await menu(page).boundingBox())!;
    if (width < 1024) expect(Math.round(box.y + box.height), `${width}`).toBe(height); else expect(box.x, `${width}`).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `${width}`).toBeLessThanOrEqual(0);
    const small = await menu(page).getByRole('link').evaluateAll((links) => links.filter((link) => Math.min(link.clientWidth, link.clientHeight) < 44).length);
    expect(small, `${width}`).toBe(0);
  }
});

test('la page affichée est allumée, une fiche garde sa rubrique allumée', async ({ page }) => {
  await visit(page);
  const lit = menu(page).locator('[aria-current=page]');
  await expect(lit).toHaveText('Accueil');
  await menu(page).getByRole('link', { name: '229 Citoyen' }).click();
  await expect(page).toHaveURL(/\/essai\/citoyen$/);
  await expect(lit).toHaveText('229 Citoyen');
  await page.getByRole('link', { name: 'La police m\'arrête sur la route' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('La police m\'arrête sur la route');
  await expect(lit).toHaveText('229 Citoyen');
});

test('toucher l\'entrée allumée remonte en haut', async ({ page }) => {
  await visit(page);
  await page.setViewportSize({ width: 390, height: 500 });
  await page.evaluate(() => window.scrollTo(0, 400));
  await menu(page).getByRole('link', { name: 'Accueil' }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test('retour : l\'écran d\'avant, ou la page parente en arrivant par un lien partagé', async ({ page }) => {
  await visit(page, '/ussd');
  await menu(page).getByRole('link', { name: '229 Citoyen' }).click();
  await page.getByRole('link', { name: 'Je veux porter plainte' }).click();
  await page.getByRole('button', { name: 'Retour' }).click();
  await expect(page).toHaveURL(/\/essai\/citoyen$/);

  await visit(page, '/citoyen/route');
  await page.getByRole('button', { name: 'Retour' }).click();
  await expect(page).toHaveURL(/\/essai\/citoyen$/);
});

test('langue : la liste s\'ouvre, le choix s\'affiche et suit d\'un écran à l\'autre', async ({ page }) => {
  await visit(page);
  await page.getByRole('button', { name: 'Langue Français' }).click();
  await page.getByRole('option', { name: 'Fɔngbè' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Langue Fɔngbè' })).toBeVisible();
  await menu(page).getByRole('link', { name: 'Plus' }).click();
  await menu(page).getByRole('link', { name: 'Accueil' }).click();
  await expect(page.getByRole('button', { name: 'Langue Fɔngbè' })).toBeVisible();
});

test('au téléphone, un message et le bas de page restent au-dessus de la barre', async ({ page }) => {
  await visit(page, '/citoyen/route');
  await page.setViewportSize({ width: 360, height: 640 });
  await page.getByRole('button', { name: 'Partager' }).click();
  const toast = page.getByRole('region', { name: /Messages/ }).getByRole('listitem');
  await expect(toast).toBeVisible();
  await page.waitForTimeout(300);
  // Le rond jaune dépasse de la barre : c'est lui la limite
  const bubble = (await menu(page).locator('[aria-current=page] > span').first().boundingBox())!;
  const message = (await toast.boundingBox())!;
  expect(message.y + message.height).toBeLessThan(bubble.y);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect.poll(async () => { const note = (await page.getByText('Texte d\'exemple, sans valeur juridique.').boundingBox())!; return note.y + note.height < bubble.y; }).toBe(true);
});

test('clavier : « Aller au contenu » est le premier arrêt et saute le menu', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'Safari ne s\'arrête sur les liens que si la personne l\'a demandé dans ses réglages');
  await visit(page);
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Aller au contenu' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport({ ratio: 1 });
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  await expect(page).toHaveURL(/\/essai$/);
});
