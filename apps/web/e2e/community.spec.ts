/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 22:06
 * @ Description: Aider : signaler une erreur, traduire, confirmer, sans compte ; et ce qui se passe quand l'envoi échoue.
 */

import type { Page } from '@playwright/test';
import { expect, test } from '@playwright/test';
import { open, violations } from '../../../packages/ui/e2e/open-page';

const TEXTS = { total: 7, texts: [{ entryId: 'a', path: 'title', label: 'Orage, titre', source: 'L\'orage arrive', current: '', proposals: [{ id: 'p', text: 'Beene', confirmations: 1 }] }] };

/** Répond à la place de l'API, et garde ce qui part. */
async function listen(page: Page, status = 204): Promise<{ path: string; body: Record<string, unknown> }[]> {
  const sent: { path: string; body: Record<string, unknown> }[] = [];
  await page.route('**/api/v1/community/**', async (route) => {
    const request = route.request();
    if (request.method() === 'GET') return route.fulfill({ json: TEXTS });
    sent.push({ path: new URL(request.url()).pathname, body: request.postDataJSON() as Record<string, unknown> });

    return route.fulfill({ status });
  });

  return sent;
}

test('signaler une erreur depuis une fiche : la page est déjà choisie', async ({ page }) => {
  const sent = await listen(page);
  await open(page, 'light', '/citoyen/travail/salaire-impaye');
  await page.getByRole('link', { name: /^Une erreur/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Aider Lafia');
  await expect(page.getByRole('combobox')).toContainText('Mon salaire');
  await page.getByText('L\'information est fausse').click();
  await page.getByRole('button', { name: 'Envoyer' }).click();
  await expect(page.getByText('Envoyé, merci !').first()).toBeVisible();
  expect(sent).toHaveLength(1);
  expect(sent[0]?.body).toMatchObject({ page: '/citoyen/travail/salaire-impaye', reason: 'mistake' });
});

test('envoi raté : on le dit, et le texte reste', async ({ page }) => {
  await listen(page, 503);
  await open(page, 'light', '/plus/aider');
  await page.getByText('Autre chose').click();
  await page.getByRole('textbox').fill('Le quartier a changé de nom');
  await page.getByRole('button', { name: 'Envoyer' }).click();
  await expect(page.getByText('L\'envoi n\'a pas marché.', { exact: false }).first()).toBeVisible();
  await expect(page.getByRole('textbox')).toHaveValue('Le quartier a changé de nom');
});

test('traduire et confirmer : le même téléphone, sans nom', async ({ page }) => {
  const sent = await listen(page);
  await open(page, 'light', '/plus/traduire');
  await page.getByRole('combobox').click();
  await page.getByRole('option', { name: /Dendi/ }).click();
  await expect(page.getByText('L\'orage arrive')).toBeVisible();
  expect(await violations(page)).toEqual([]);
  await page.getByRole('button', { name: 'C\'est juste' }).click();
  await expect(page.getByText('Merci !').first()).toBeVisible();
  await page.getByRole('textbox').fill('Beene ga kaa');
  await page.getByRole('button', { name: 'Envoyer' }).click();
  await expect.poll(() => sent.length).toBe(2);
  expect(sent[0]).toMatchObject({ path: '/api/v1/community/proposals/p/vote', body: { agrees: true } });
  expect(sent[1]?.body).toMatchObject({ entryId: 'a', language: 'ddn', path: 'title', text: 'Beene ga kaa' });
  expect(sent[1]?.body.phone).toBe(sent[0]?.body.phone);
});

test('« Effacer mes traces » oublie aussi le code du téléphone', async ({ page }) => {
  await open(page, 'light', '/plus');
  await page.evaluate(() => { localStorage.setItem('lafia.aide', 'x'); });
  await page.getByRole('button', { name: /Effacer mes traces/ }).click();
  await page.getByRole('button', { name: 'Tout effacer' }).click();
  await expect.poll(() => page.evaluate(() => localStorage.getItem('lafia.aide'))).toBeNull();
});
