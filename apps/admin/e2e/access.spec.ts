/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Qui entre et ce que chacun peut faire : mauvais mot de passe, session finie, rôle limité, équipe.
 */

import { expect, test } from '@playwright/test';
import { open } from '../../../packages/ui/e2e/open-page';
import { PASSWORD, STATES } from './accounts';

test.describe('sans session', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('toute page mène à la connexion ; un mauvais mot de passe est refusé', async ({ page }, info) => {
    await page.goto('/equipe');
    await expect(page).toHaveURL('/connexion?suite=/equipe');
    await page.getByLabel('Adresse email').fill(`inconnu-${info.project.name}@example.com`);
    await page.getByLabel('Mot de passe', { exact: true }).fill('mauvais-mot-de-passe');
    await page.getByRole('button', { name: 'Entrer' }).click();
    await expect(page.getByRole('alert')).toBeVisible();
    await expect(page).toHaveURL(/connexion/);
  });
});

test.describe('traductrice ou traducteur', () => {
  test.use({ storageState: STATES.translator });

  test('voit les traductions, pas les lois ni l\'équipe, et ne modifie pas les contenus', async ({ page }) => {
    await open(page, 'light', '/');
    const menu = page.getByRole('navigation').filter({ visible: true }).first();
    await expect(menu.getByRole('link', { name: 'Traduire' })).toBeVisible();
    await expect(menu.getByRole('link', { name: 'Lois' })).toHaveCount(0);
    await page.goto('/equipe');
    await expect(page).toHaveURL('/');
    await page.goto('/contenus/home');
    await expect(page.getByText('Ton rôle permet de lire, pas de modifier.')).toBeVisible();
    await expect(page.locator('[data-savebar]')).toHaveCount(0);
  });

  test('l\'API refuse aussi, même sans passer par l\'écran', async ({ page }) => {
    await open(page, 'light', '/');
    expect((await page.request.get('/api/v1/admin/team')).status()).toBe(403);
  });
});

test('ajouter une personne, elle entre, puis lui fermer la porte', async ({ page, browser, baseURL }, info) => {
  const email = `nouvelle-${info.project.name}@example.com`;
  await open(page, 'light', '/equipe/personnes/nouveau');
  await page.getByLabel('Nom', { exact: true }).fill(`Aïcha ${info.project.name}`);
  await page.getByLabel('Adresse email').fill(email);
  await page.getByRole('combobox', { name: 'Rôle' }).click();
  await page.getByRole('option', { name: 'Rédaction' }).click();
  await page.getByLabel('Mot de passe', { exact: true }).fill(PASSWORD);
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page).toHaveURL('/equipe');

  const visitor = await browser.newContext({ baseURL: baseURL!, storageState: { cookies: [], origins: [] } });
  const other = await visitor.newPage();
  await other.goto('/');
  await other.getByLabel('Adresse email').fill(email);
  await other.getByLabel('Mot de passe', { exact: true }).fill(PASSWORD);
  await other.getByRole('button', { name: 'Entrer' }).click();
  await expect(other.getByRole('heading', { level: 1 })).toContainText('Bonjour Aïcha');

  await page.getByRole('link', { name: `Aïcha ${info.project.name}` }).filter({ visible: true }).click();
  await page.getByRole('switch', { name: /Peut entrer/ }).click();
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page).toHaveURL('/equipe');
  await other.goto('/contenus');
  await expect(other).toHaveURL(/connexion/);
  await visitor.close();
});

test('un rôle : le créer, puis le supprimer', async ({ page }, info) => {
  const label = `Essai ${info.project.name}`;
  await open(page, 'light', '/equipe/roles/nouveau');
  await page.getByLabel('Nom du rôle').fill(label);
  await page.getByRole('checkbox', { name: 'Traduire' }).check();
  await page.getByRole('button', { name: 'Enregistrer' }).click();
  await expect(page).toHaveURL('/equipe');
  await page.getByRole('link', { name: new RegExp(label) }).click();
  await page.getByRole('button', { name: 'Supprimer ce rôle' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Supprimer ce rôle' }).click();
  await expect(page).toHaveURL('/equipe');
  await expect(page.getByRole('link', { name: new RegExp(label) })).toHaveCount(0);
});
