/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:58
 * @ Description: Deux personnes sur le même élément : la seconde est prévenue et rien n'est écrasé.
 */

import { expect, test } from '@playwright/test';
import { open } from '../../../packages/ui/e2e/open-page';

test('le second enregistrement est refusé, le texte écrit reste à l\'écran', async ({ page, context }, info) => {
  await open(page, 'light', '/contenus/tip/nouveau');
  await page.getByLabel('Situation').fill(`À deux ${info.project.name}`);
  await page.getByRole('button', { name: 'Enregistrer', exact: true }).click();
  await expect(page).not.toHaveURL(/nouveau/);
  await expect(page.getByLabel('Situation')).toHaveValue(`À deux ${info.project.name}`);

  const other = await context.newPage();
  await other.goto(page.url());
  await other.getByLabel('Conseil', { exact: true }).fill('Écrit par l\'autre');
  await other.getByRole('button', { name: 'Enregistrer', exact: true }).click();
  await expect(other.getByText('Tout est enregistré')).toBeVisible();

  await page.getByLabel('Conseil', { exact: true }).fill('Écrit ici');
  await page.getByRole('button', { name: 'Enregistrer', exact: true }).click();
  await expect(page.getByText(/Quelqu'un vient de changer cet élément/).first()).toBeVisible();
  await expect(page.getByLabel('Conseil', { exact: true })).toHaveValue('Écrit ici');
  await other.reload();
  await expect(other.getByLabel('Conseil', { exact: true })).toHaveValue('Écrit par l\'autre');
});
