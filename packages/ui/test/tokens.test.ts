/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Vérifie les couleurs : contraste suffisant dans les trois modes, fichier CSS à jour.
 */

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { COLOR_TOKENS } from '../app/tokens/color-tokens';
import { contrastRatio } from '../app/tokens/contrast';
import { renderTokens } from '../app/tokens/render-tokens';

const MODES = ['light', 'dark', 'sun'] as const;
const byName = new Map(COLOR_TOKENS.map((token) => [token.name, token]));

describe('contraste', () => {
  it('mesure 21 entre noir et blanc, 1 entre deux couleurs identiques', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
    expect(contrastRatio('#C8281E', '#C8281E')).toBe(1);
  });

  it.each(MODES)('reste lisible en mode %s', (mode) => {
    const failures = COLOR_TOKENS.flatMap((token) => {
      if (token.on === undefined) return [];
      const other = byName.get(token.on);
      if (other === undefined) return [`${token.name} : jeton ${token.on} inconnu`];
      const ratio = contrastRatio(token[mode], other[mode]);

      return ratio < (token.min ?? 4.5) ? [`${token.name} sur ${token.on} : ${ratio.toFixed(2)}`] : [];
    });

    expect(failures).toEqual([]);
  });

  // Textes posés aussi ailleurs que sur leur fond principal
  it.each(MODES)('garde lisibles les textes sur les autres fonds en mode %s', (mode) => {
    const pairs = [['ink', 'sunken'], ['link', 'soft-hover'], ['link', 'soft-press'], ['ink', 'soft'], ['ink', 'soft-press'], ['muted', 'soft'], ['on-delete', 'page'], ['on-accent', 'accent-press']] as const;
    const failures = pairs.filter(([text, fill]) => contrastRatio(byName.get(text)![mode], byName.get(fill)![mode]) < 4.5);

    expect(failures).toEqual([]);
  });
});

describe('jetons', () => {
  it('ont des noms uniques et des couleurs écrites #RRGGBB', () => {
    expect(byName.size).toBe(COLOR_TOKENS.length);
    expect(COLOR_TOKENS.filter((token) => MODES.some((mode) => !/^#[0-9A-F]{6}$/.test(token[mode])))).toEqual([]);
  });

  it('correspondent à tokens.css (sinon : npm run generate:tokens)', () => {
    expect(readFileSync(new URL('../app/assets/css/tokens.css', import.meta.url), 'utf8')).toBe(renderTokens());
  });
});
