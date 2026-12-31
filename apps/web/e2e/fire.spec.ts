/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 18:20
 * @ Description: Pompiers par commune : choisir la sienne, la retrouver, chercher dans la liste complète.
 */

import { expect, test } from '@playwright/test';
import { open, violations } from '../../../packages/ui/e2e/open-page';

test('ma commune : ses trois numéros, encore là après rechargement', async ({ page }) => {
  await open(page, 'light', '/urgences');
  await page.getByRole('combobox', { name: 'Ta commune' }).click();
  await page.getByRole('option', { name: /Parakou/ }).click();
  const list = page.getByRole('list', { name: 'Parakou' });
  await expect(list.getByRole('listitem')).toHaveCount(3);
  await page.reload();
  await expect(list).toContainText('01 52 98 01 33');
});

test('toutes les communes : 26, et la recherche ne demande pas les accents', async ({ page }) => {
  await open(page, 'light', '/urgences/pompiers');
  const stations = page.locator('main details');
  await expect(stations).toHaveCount(26);
  await page.getByRole('searchbox').or(page.getByRole('textbox')).or(page.getByRole('combobox')).first().fill('pobe');
  await expect(stations).toHaveCount(1);
  await stations.locator('summary').click();
  await expect(stations.getByRole('listitem')).toHaveCount(3);
  expect(await violations(page)).toEqual([]);
});

for (const theme of ['dark', 'sun']) {
  test(`${theme} : la liste reste lisible et ne déborde pas`, async ({ page }) => {
    const errors = await open(page, theme, '/urgences/pompiers');
    await page.locator('main summary').first().click();
    expect(await violations(page)).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}
