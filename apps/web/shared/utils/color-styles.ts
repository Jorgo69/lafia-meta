/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Couleurs changées dans l'admin, écrites en variables CSS par-dessus celles du design system.
 */

import type { ColorChange } from '../types/content';

/** Rien d'autre qu'un nom et une couleur ne doit pouvoir entrer dans la feuille de style. */
const safe = (color: ColorChange): boolean => /^[a-z-]+$/.test(color.name) && [color.light, color.dark, color.sun].every((value) => /^#[0-9a-f]{6}$/i.test(value));

/** @returns une règle par mode ; `html` rend chaque règle plus forte que celle d'origine, quel que soit l'ordre des fichiers */
export function colorStyles(colors: readonly ColorChange[]): string {
  const kept = colors.filter(safe);
  const block = (selector: string, mode: 'light' | 'dark' | 'sun'): string => `${selector}{${kept.map((color) => `--la-${color.name}:${color[mode]}`).join(';')}}`;

  return [block('html:root', 'light'), block('html[data-theme="dark"]', 'dark'), block('html[data-theme="sun"]', 'sun')].join('');
}
