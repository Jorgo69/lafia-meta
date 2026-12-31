/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Écrit le contenu de tokens.css à partir des jetons. Séparé du script pour que le test vérifie que le fichier est à jour.
 */

import { COLOR_TOKENS, type ColorToken } from './color-tokens.ts';

/** Variables CSS d'un mode. */
function block(selector: string, mode: 'light' | 'dark' | 'sun', scheme: 'light' | 'dark', stroke: string): string {
  const lines = COLOR_TOKENS.map((token: ColorToken) => `  --la-${token.name}: ${token[mode]};`);

  // --la-stroke : contour des boutons et cartes, visible seulement en plein soleil
  return `${selector} {\n  color-scheme: ${scheme};\n  --la-stroke: ${stroke};\n${lines.join('\n')}\n}`;
}

/** Fichier tokens.css complet : trois modes, puis les classes Tailwind (`bg-action`, `text-ink`…). */
export function renderTokens(): string {
  return [
    '/* Fichier généré par `npm run generate:tokens`, ne pas modifier : la source est app/tokens/color-tokens.ts */',
    block(":root,\n[data-theme='light']", 'light', 'light', '0px'),
    block("[data-theme='dark']", 'dark', 'dark', '0px'),
    block("[data-theme='sun']", 'sun', 'light', '2px'),
    `@theme inline {\n${COLOR_TOKENS.map((token) => `  --color-${token.name}: var(--la-${token.name});`).join('\n')}\n}`,
  ].join('\n\n') + '\n';
}
