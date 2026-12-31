/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Traduire, trier les lois, changer les couleurs et les phrases.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:07 (langues)
 */

import { expect, test } from '@playwright/test';
import { open } from '../../../packages/ui/e2e/open-page';

const PROJECTS = ['chrome', 'firefox', 'safari', 'petit-android', 'iphone'];
/** Conseils pour lesquels E2eSeeder.php pose une proposition. */
const TIPS = ['Un ancien numéro à 8 chiffres', '« Je t\'ai envoyé de l\'argent par erreur »', 'On a volé mon téléphone', 'Le courant est coupé', 'Un fil électrique est par terre'];

test('traduire : les lettres du pays s\'écrivent, le texte se garde, « Valider » le publie', async ({ page }, info) => {
  const place = Math.max(0, PROJECTS.indexOf(info.project.name));
  await open(page, 'light', '/traductions/ddn');
  const card = page.getByRole('article').nth(place);
  await card.getByRole('textbox').fill('Essai');
  await card.getByRole('button', { name: 'ɔ', exact: true }).click();
  await expect(card.getByRole('textbox')).toHaveValue('Essaiɔ');
  await expect(card.getByText('Brouillon')).toBeVisible();
  await card.getByRole('button', { name: 'Valider' }).click();
  await expect(card.getByText('Validé').first()).toBeVisible();
  await page.reload();
  await expect(page.getByRole('article').nth(place).getByRole('textbox')).toHaveValue('Essaiɔ');
});

test('garder une loi ouvre un brouillon à expliquer', async ({ page }, info) => {
  await open(page, 'light', '/lois');
  const reference = `Loi n° 2027-0${Math.max(0, PROJECTS.indexOf(info.project.name)) + 1} du 5 janvier 2027`;
  await page.getByRole('article').filter({ hasText: reference }).getByRole('button', { name: 'Garder' }).click();
  await expect(page).toHaveURL(/\/contenus\/law\//);
  await expect(page.locator('[data-savebar]').getByText('Brouillon')).toBeVisible();
});

test('une couleur illisible empêche de publier', async ({ page }) => {
  await open(page, 'light', '/contenus/theme');
  await page.getByRole('combobox').first().click();
  await page.getByRole('option').filter({ hasText: 'Texte' }).first().click();
  await expect(page.getByRole('button', { name: 'Remettre d\'origine' })).toBeVisible();
  const clear = page.getByRole('textbox', { name: 'Clair', exact: true });
  const before = await clear.inputValue();
  // Un gris moyen ne se lit ni sur clair ni sur foncé
  await clear.fill('#BBBBBB');
  await expect(page.getByText(/ne se lit pas avec/).first()).toBeVisible();
  await expect(page.getByRole('button', { name: 'Publier', exact: true })).toBeDisabled();
  await clear.fill(before);
  await expect(page.getByText(/ne se lit pas avec/)).toHaveCount(0);
});

test('changer une phrase du site : la chercher, l\'écrire, la retrouver', async ({ page }) => {
  await open(page, 'light', '/contenus/texts');
  await page.getByLabel('Chercher une phrase').fill('tous les numéros');
  const field = page.locator('[data-savebar]').locator('xpath=..').getByLabel(/^Tous les numéros/);
  await field.fill('Voir les numéros');
  await expect(page.getByText('Pas encore enregistré')).toBeVisible();
  await page.getByLabel('Chercher une phrase').fill('');
  await page.getByRole('switch', { name: 'Seulement celles changées' }).click();
  await expect(field).toHaveValue('Voir les numéros');
});

test('montrer sans relecture : le texte part sur le site, il reste à relire', async ({ page }, info) => {
  await open(page, 'light', '/traductions/bba');
  const card = page.getByRole('article').nth(Math.max(0, PROJECTS.indexOf(info.project.name)));
  await card.getByRole('textbox').fill('Essai');
  const block = card.locator('xpath=..');
  await block.getByRole('button', { name: 'Montrer sans relecture' }).click();
  await expect(block.getByText('Visible sur le site')).toBeVisible();
  await expect(card.getByText('Brouillon')).toBeVisible();
});

test('proposition d\'un visiteur : corrigée, acceptée, elle quitte la liste', async ({ page }, info) => {
  const number = Math.max(0, PROJECTS.indexOf(info.project.name)) + 1;
  await open(page, 'light', '/propositions');
  // Chaque navigateur a la sienne, repérée par son texte français
  const card = page.getByRole('article').filter({ hasText: TIPS[number - 1] });
  await expect(card.getByRole('textbox')).toHaveValue(`Proposition ${number}`);
  await card.getByRole('textbox').fill(`Corrigée ${number}`);
  await card.getByRole('button', { name: 'Accepter' }).click();
  await expect(card).toHaveCount(0);
  await page.getByRole('main').getByText('Acceptées').click();
  await expect(card.getByText(`Corrigée ${number}`)).toBeVisible();
});
