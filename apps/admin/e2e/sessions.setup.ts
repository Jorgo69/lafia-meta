/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Ouvre une session par compte d'essai, par le vrai écran de connexion.
 */

import { expect, test } from '@playwright/test';
import { ACCOUNTS, PASSWORD, STATES } from './accounts';

for (const name of ['manager', 'translator'] as const) {
  test(`entrer : ${name}`, async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Adresse email').fill(ACCOUNTS[name]);
    await page.getByLabel('Mot de passe', { exact: true }).fill(PASSWORD);
    await page.getByRole('button', { name: 'Entrer' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Bonjour');
    await page.context().storageState({ path: STATES[name] });
  });
}
