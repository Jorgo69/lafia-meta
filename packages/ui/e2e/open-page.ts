/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 13:10
 * @ Description: Aides des parcours : ouvrir le catalogue sans erreur, contrôler l'accessibilité.
 */

import type { Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

/** Ouvre le catalogue dans un thème et attend que Vue ait pris la main ; rend la liste des erreurs, qui se remplit ensuite. */
export async function open(page: Page, theme = 'light', path = '/design-system'): Promise<string[]> {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error' || /hydration/i.test(message.text())) errors.push(message.text()); });
  await page.addInitScript((value) => { if (!localStorage.getItem('lafia.theme')) localStorage.setItem('lafia.theme', value); }, theme);
  await page.goto(path);
  await page.waitForFunction(() => document.querySelector('#__nuxt') !== null && '__vue_app__' in document.querySelector('#__nuxt')!);

  return errors;
}

/** Défauts d'accessibilité (WCAG 2.1 AA) de la page telle qu'elle est affichée. */
export async function violations(page: Page): Promise<string[]> {
  // Pendant un fondu, un texte est à moitié transparent : on mesure une fois l'apparition finie
  await page.evaluate(() => Promise.allSettled(document.getAnimations().filter((animation) => animation.effect?.getComputedTiming().iterations !== Infinity).map((animation) => animation.finished)));
  await page.addScriptTag({ content: axe });

  return page.evaluate(async () => {
    const runner = (window as unknown as { axe: { run: (root: Document, options: object) => Promise<{ violations: { id: string; nodes: { target: string[] }[] }[] }> } }).axe;
    const result = await runner.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'] });

    return result.violations.map((violation) => `${violation.id} : ${violation.nodes.map((node) => node.target.join(' ')).slice(0, 5).join(' | ')}`);
  });
}
