/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Tests des refus de l'API et des couleurs illisibles.
 */

import { describe, expect, it } from 'vitest';
import { readRefusal } from '../app/utils/api-refusal';
import { colorIssues } from '../app/utils/color-issues';
import { SCREEN } from '../app/utils/screen-texts';

describe('refus de l\'API', () => {
  it('garde un problème par champ, et dit de regarder les champs', () => {
    const refusal = readRefusal(422, { message: 'x', errors: { title: ['Écris un titre.', 'autre'], 'steps.0.text': 'Trop long.' } });
    expect(refusal.message).toBe(SCREEN.api.fields);
    expect(refusal.errors).toEqual({ title: 'Écris un titre.', 'steps.0.text': 'Trop long.' });
  });

  it('répète la phrase de l\'API quand elle explique une règle', () => {
    expect(readRefusal(422, { message: 'Garde au moins une personne.' }).message).toBe('Garde au moins une personne.');
  });

  it('ne montre jamais un message technique', () => {
    expect(readRefusal(500, { message: 'SQLSTATE[HY000]' }).message).toBe(SCREEN.api.broken);
    expect(readRefusal(0, undefined).message).toBe(SCREEN.api.offline);
    expect(readRefusal(429, undefined).message).toBe(SCREEN.api.tooMany);
    expect(readRefusal(404, undefined).message).toBe(SCREEN.api.missing);
  });
});

describe('couleurs illisibles', () => {
  it('laisse passer les couleurs d\'origine', () => {
    expect(colorIssues([])).toEqual([]);
  });

  it('arrête un texte de la couleur de son fond, dans chaque mode où c\'est le cas', () => {
    const issues = colorIssues([{ name: 'ink', light: '#FFFFFF', dark: '#FFFFFF', sun: '#000000' }]);
    expect(issues.some((issue) => issue.mode === 'light')).toBe(true);
    expect(issues.some((issue) => issue.mode === 'sun')).toBe(false);
  });

  it('attend que le code soit fini d\'écrire avant de juger', () => {
    expect(colorIssues([{ name: 'ink', light: '#FF', dark: '#FFFFFF', sun: '#000000' }]).filter((issue) => issue.mode === 'light')).toEqual([]);
  });
});
