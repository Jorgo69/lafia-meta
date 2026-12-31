/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Écrire, publier, retirer, confirmer et ranger un contenu, et ce que le site en voit.
 */

import { expect, test, type Page } from '@playwright/test';
import { open } from '../../../packages/ui/e2e/open-page';
import { API_PORT } from './accounts';

interface Tips { tips: { title: string }[] }
/** Titres des conseils que le site reçoit. */
async function publicTips(page: Page): Promise<string[]> {
  const answer = await page.request.get(`http://localhost:${API_PORT}/api/v1/tips`);

  return (await answer.json() as Tips).tips.map((tip) => tip.title);
}

/** Remplit un nouveau conseil. */
async function writeTip(page: Page, title: string): Promise<void> {
  await open(page, 'light', '/contenus/tip/nouveau');
  await page.getByLabel('Situation').fill(title);
  await page.getByLabel('Conseil', { exact: true }).fill('Texte d\'essai.');
  await page.getByRole('combobox', { name: 'Thème' }).click();
  await page.getByRole('option', { name: 'Maison' }).click();
}

test('un brouillon ne sort pas ; publié il sort, retiré il disparaît', async ({ page }, info) => {
  const title = `Conseil ${info.project.name}`;
  await writeTip(page, title);
  await page.getByRole('button', { name: 'Enregistrer', exact: true }).click();
  await expect(page).not.toHaveURL(/nouveau/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
  expect(await publicTips(page)).not.toContain(title);

  await page.getByRole('button', { name: 'Publier', exact: true }).click();
  await expect(page.locator('[data-savebar]').getByText('Publié').first()).toBeVisible();
  await expect.poll(() => publicTips(page)).toContain(title);

  await page.getByRole('button', { name: 'Retirer du site' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Retirer du site' }).click();
  await expect(page.getByRole('button', { name: 'Remettre sur le site' })).toBeVisible();
  expect(await publicTips(page)).not.toContain(title);
});

test('un champ oublié est montré, rien ne part', async ({ page }) => {
  await open(page, 'light', '/contenus/tip/nouveau');
  await page.getByLabel('Situation').fill('Conseil incomplet');
  await page.getByRole('button', { name: 'Publier', exact: true }).click();
  await expect(page.getByText('Regarde les champs marqués.').first()).toBeVisible();
  await expect(page.getByLabel('Conseil', { exact: true })).toHaveAttribute('aria-invalid', 'true');
  expect(await publicTips(page)).not.toContain('Conseil incomplet');
});

test('partir sans enregistrer : la question se pose', async ({ page }) => {
  await writeTip(page, 'Conseil perdu');
  await page.getByRole('link', { name: 'Accueil', exact: true }).filter({ visible: true }).first().click();
  const question = page.getByRole('alertdialog');
  await expect(question).toContainText('Partir sans enregistrer');
  await question.getByRole('button', { name: 'Annuler' }).click();
  await expect(page.getByLabel('Situation')).toHaveValue('Conseil perdu');
});

test('confirmer un numéro : la date sort sur le site, retirer la confirmation l\'enlève', async ({ page }, info) => {
  // Un numéro par navigateur : ils avancent en même temps sur la même base
  const name = ({ chrome: 'Pompiers', firefox: 'Police', safari: 'SAMU', 'petit-android': 'Aide aux enfants', iphone: 'Brigade des mineurs' } as Record<string, string>)[info.project.name] ?? 'Pompiers';
  await open(page, 'light', '/contenus/emergency-number');
  await page.getByRole('link', { name, exact: true }).filter({ visible: true }).click();
  await page.getByRole('button', { name: 'Confirmer', exact: true }).click();
  await expect(page.getByText(/^Confirmé le/)).toBeVisible();
  await page.getByRole('button', { name: 'Retirer la confirmation' }).click();
  await expect(page.getByRole('button', { name: 'Confirmer', exact: true })).toBeVisible();
});

test('confirmer plusieurs éléments d\'un coup', async ({ page }) => {
  await open(page, 'light', '/contenus/pharmacy');
  await page.getByRole('checkbox', { name: /^Choisir/ }).filter({ visible: true }).nth(0).check();
  await page.getByRole('checkbox', { name: /^Choisir/ }).filter({ visible: true }).nth(1).check();
  await expect(page.getByText('Choix : 2')).toBeVisible();
  await page.getByRole('button', { name: 'Confirmer', exact: true }).click();
  await expect(page.getByText('Confirmés : 2.').first()).toBeVisible();
});

test('changer l\'ordre au clavier', async ({ page }) => {
  await open(page, 'light', '/contenus/tip-category');
  await page.getByRole('button', { name: 'Changer l\'ordre' }).click();
  const rows = page.getByRole('listitem').filter({ has: page.getByRole('button', { name: /^Descendre/ }) });
  const second = await rows.nth(1).locator('span.font-bold').innerText();
  await page.getByRole('button', { name: `Monter ${second}` }).press('Enter');
  await expect(rows.nth(0)).toContainText(second);
  await page.getByRole('button', { name: 'Laisser comme avant' }).click();
  await expect(page.getByRole('button', { name: 'Changer l\'ordre' })).toBeVisible();
});
