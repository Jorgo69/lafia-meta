/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 13:10
 * @ Description: Parcours de saisie : formulaire, téléphone, liste, recherche au clavier et au doigt, filtres.
 */

import { expect, test } from '@playwright/test';
import { open, violations } from './open-page';

test('formulaire vide : tout se signale, le curseur va au premier, rien ne part', async ({ page }) => {
  const errors = await open(page);
  const form = page.locator('[data-demo=form]');
  await form.getByRole('button', { name: 'Envoyer' }).click();
  await expect(form.getByText('Remplis ce champ.')).toHaveCount(2);
  await expect(form.getByText('Choisis une réponse.')).toHaveCount(2);
  await expect(form.getByLabel('Ton nom')).toBeFocused();
  await expect(form.getByLabel('Ton nom')).toHaveAccessibleDescription('Remplis ce champ.');
  await expect(form.locator('[data-received]')).toHaveCount(0);
  expect(await violations(page)).toEqual([]);
  expect(errors).toEqual([]);
});

test('formulaire rempli : ancien numéro complété, commune cherchée, envoi', async ({ page }) => {
  const errors = await open(page);
  const form = page.locator('[data-demo=form]');
  await form.getByLabel('Ton nom').fill('Awa');
  const phone = form.getByLabel('Ton téléphone');
  await phone.pressSequentially('97a123456');
  await expect(phone).toHaveValue('97 12 34 56');
  await phone.blur();
  await expect(phone).toHaveValue('01 97 12 34 56');
  await expect(form.getByText('Ancien numéro : on a ajouté 01 devant.')).toBeVisible();

  await form.getByRole('combobox', { name: /Ta commune/ }).click();
  await expect(page.getByRole('option')).toHaveCount(15);
  expect(await violations(page)).toEqual([]);
  const search = page.getByRole('textbox', { name: 'Rechercher' });
  await page.getByRole('option').last().scrollIntoViewIfNeeded();
  await expect(search).toBeInViewport({ ratio: 1 });
  await search.fill('seme');
  await page.getByRole('option', { name: 'Sèmè-Podji' }).click();
  await expect(page.getByRole('option')).toHaveCount(0);
  await expect(form.getByRole('combobox', { name: 'Ta commune Sèmè-Podji' })).toBeFocused();

  await form.getByText('À la maison').click();
  await form.getByRole('button', { name: 'Envoyer' }).click();
  await expect(form.locator('[data-received]')).toHaveText('{"name":"Awa","phone":"+2290197123456","commune":"Sèmè-Podji","place":"home"}');
  expect(errors).toEqual([]);
});

test('téléphone : corriger au milieu ne déplace pas le curseur', async ({ page }) => {
  await open(page);
  const phone = page.locator('[data-demo=form]').getByLabel('Ton téléphone');
  await phone.fill('0197123456');
  await phone.evaluate((input: HTMLInputElement) => input.setSelectionRange(5, 5));
  await phone.press('Backspace');
  await phone.press('5');
  await expect(phone).toHaveValue('01 95 12 34 56');
  expect(await phone.evaluate((input: HTMLInputElement) => input.selectionStart)).toBe(5);
});

test('l\'erreur ne déplace pas ce qui suit', async ({ page }) => {
  await open(page);
  const form = page.locator('[data-demo=form]');
  const button = form.getByRole('button', { name: 'Envoyer' });
  const place = () => button.evaluate((element) => Math.round(element.getBoundingClientRect().top + window.scrollY));
  const before = await place();
  await button.click();
  await expect(form.getByText('Remplis ce champ.')).toHaveCount(2);
  expect(await place()).toBe(before);
});

test('recherche : sans accent, au clavier, sans résultat, au micro', async ({ page }) => {
  await open(page);
  const demo = page.locator('[data-demo=search]');
  const input = demo.getByRole('combobox');
  await input.fill('proprietaire');
  await expect(demo.getByRole('option')).toHaveCount(1);
  expect(await violations(page)).toEqual([]);
  await input.press('ArrowDown');
  await input.press('Enter');
  await expect(demo.locator('[data-result]')).toHaveText('Fiche 11');
  await expect(demo.getByRole('option')).toHaveCount(0);
  await demo.getByRole('button', { name: 'Effacer' }).click();
  await expect(input).toBeFocused();
  await input.fill('zzz');
  await expect(demo.getByText('Rien pour « zzz ». Essaie un autre mot.')).toBeVisible();
  await demo.getByRole('button', { name: 'Rechercher' }).click();
  await expect(demo.locator('[data-result]')).toHaveText('Recherche : zzz');
  await demo.getByRole('button', { name: 'Effacer' }).click();
  await demo.getByRole('button', { name: 'Parler' }).click();
  await expect(demo.getByRole('button', { name: 'Arrêter l\'écoute' })).toBeVisible();
  await expect(input).toHaveValue('loyer');
});

test('recherche : un appui sur une proposition la choisit', async ({ page, isMobile }) => {
  await open(page);
  const demo = page.locator('[data-demo=search]');
  await demo.getByRole('combobox').fill('police');
  const option = demo.getByRole('option').first();
  await (isMobile ? option.tap() : option.click());
  await expect(demo.locator('[data-result]')).toHaveText('Fiche 1');
});

test('filtres : panneau au téléphone, à plat sur grand écran, tout effacer', async ({ page, isMobile }) => {
  await open(page);
  const demo = page.locator('[data-demo=filters]');
  const rows = demo.locator('[data-filtered] li');
  await expect(rows).toHaveCount(7);
  if (isMobile) await demo.getByRole('button', { name: 'Filtrer' }).click();
  const area = isMobile ? page.getByRole('dialog') : demo;
  await area.getByRole('button', { name: /^Police/ }).click();
  await area.getByRole('button', { name: /^Location/ }).click();
  await expect(rows).toHaveCount(4);
  expect(await violations(page)).toEqual([]);
  if (isMobile) {
    await area.getByRole('button', { name: 'Voir 4 fiches' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await demo.getByRole('button', { name: 'Filtrer · 2 actifs' }).click();
  }
  await area.getByRole('button', { name: 'Tout effacer' }).click();
  await expect(rows).toHaveCount(7);
});

test('liste : flèches et Entrée choisissent, Échap referme', async ({ page }) => {
  await open(page);
  const trigger = page.locator('[data-demo=form]').getByRole('combobox', { name: /Ta commune/ });
  await trigger.press('Enter');
  const search = page.getByRole('textbox', { name: 'Rechercher' });
  await expect(search).toBeFocused();
  await search.fill('par');
  await search.press('Enter');
  await expect(trigger).toHaveText('Parakou');
  await trigger.press('Enter');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('option')).toHaveCount(0);
  await expect(trigger).toBeFocused();
});
