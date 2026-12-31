/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Parcours du catalogue : aucune erreur, accessibilité dans les trois modes, police, thème, boutons, audio et SOS.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 13:13 (aides déplacées dans open-page.ts)
 */

import { expect, test } from '@playwright/test';
import { open, violations } from './open-page';

for (const theme of ['light', 'dark', 'sun']) {
  test(`${theme} : aucune erreur, aucun débordement, accessible`, async ({ page }) => {
    const errors = await open(page, theme);
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    expect(await violations(page)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test('aucun débordement, du plus petit téléphone au grand écran', async ({ page }) => {
  await open(page);
  for (const width of [320, 360, 390, 414, 640, 768, 1024]) {
    await page.setViewportSize({ width, height: 800 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `à ${width} px`).toBeLessThanOrEqual(0);
  }
});

test('le thème choisi s\'applique et reste après rechargement', async ({ page }) => {
  await open(page);
  await page.getByRole('radio', { name: 'Plein soleil' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'sun');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'sun');
  await expect(page.getByRole('radio', { name: 'Plein soleil' })).toBeChecked();
});

test('la police de Lafia est chargée, dans les deux graisses', async ({ page }) => {
  await open(page);
  const loaded = await page.evaluate(async () => {
    await document.fonts.ready;

    return [...document.fonts].filter((font) => /Lafia Sans/.test(font.family) && font.status === 'loaded').map((font) => font.weight).sort();
  });
  expect(loaded).toEqual(['400', '700']);
});

test('partager : attente sans changer de taille, puis réussite', async ({ page }) => {
  await open(page);
  const button = page.locator('[data-demo=share] button');
  const before = await button.boundingBox();
  await button.click();
  await expect(button).toHaveAttribute('aria-busy', 'true');
  await expect(button).toHaveAccessibleName('Partager la fiche');
  const during = await button.boundingBox();
  expect([during?.width, during?.height]).toEqual([before?.width, before?.height]);
  await expect(button).toHaveText('Lien copié');
  await expect(button).toHaveText('Partager la fiche', { timeout: 5000 });
});

test('réseau coupé : message, réessayer, puis un seul envoi malgré deux appuis', async ({ page }) => {
  await open(page);
  const demo = page.locator('[data-demo=cut]');
  await demo.getByRole('button', { name: 'Envoyer' }).click();
  await expect(demo.getByRole('alert')).toHaveText('Pas envoyé. Vérifie ta connexion.');
  await demo.getByRole('button', { name: 'Réessayer' }).dblclick();
  await expect(demo.getByRole('alert')).toHaveCount(0);
  await expect(demo.getByRole('button', { name: 'Envoyé' })).toBeVisible();
  await page.waitForTimeout(1500);
  await expect(demo.locator('[data-sent]')).toHaveText('1');
});

test('désactivé : la raison est lue, le clic ne fait rien', async ({ page }) => {
  await open(page);
  const demo = page.locator('[data-demo=reason]');
  const button = demo.getByRole('button');
  await expect(button).toHaveAccessibleDescription('Écris d\'abord ta question.');
  await button.click({ force: true });
  await expect(button).not.toHaveAttribute('aria-busy', 'true');
  await demo.getByLabel('Ta question').fill('loyer');
  await button.click();
  await expect(button).toHaveText('Trouvé');
});

test('audio et fiche gardée changent d\'étape', async ({ page }) => {
  await open(page);
  const audio = page.locator('[data-demo=audio] button');
  await audio.click();
  await expect(audio).toHaveAccessibleName('Pause');
  await audio.click();
  await expect(audio).toHaveAccessibleName('Reprendre');
  await page.locator('[data-demo=keep] button').click();
  await expect(page.locator('[data-demo=keep] button')).toHaveText('Gardée');
});

test('SOS : le bouton ne bouge pas, le numéro s\'appelle ou se copie', async ({ page, isMobile }) => {
  await open(page);
  const demo = page.locator('[data-demo=sos]');
  const sos = demo.getByRole('button', { name: /SOS|Fermer/ });
  await sos.scrollIntoViewIfNeeded();
  const place = async () => { const box = await sos.boundingBox(); const scroll = await page.evaluate(() => window.scrollY); return Math.round((box?.y ?? 0) + scroll); };
  expect((await sos.boundingBox())?.width).toBe(104);
  const before = await place();
  await sos.click();
  await expect(demo.getByText('Pompiers')).toBeVisible();
  expect(await place()).toBe(before);
  if (isMobile) {
    await expect(demo.getByRole('link', { name: /117/ })).toHaveAttribute('href', 'tel:117');
  } else {
    await expect(demo.getByRole('button', { name: /117/ })).toBeVisible();
  }
});
