/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Règles de l'application installée : coupe des titres partagés, liste complète du contenu hors ligne.
 */

import { describe, expect, it } from 'vitest';
import { wrapTitle } from '../shared/utils/wrap-title';
import { OFFLINE, SEARCH } from './saved-content';

describe('titre d\'une image de partage', () => {
  it('tient en lignes, sans mot coupé', () => {
    const lines = wrapTitle('On me menace avec mes photos', 560, 72);
    expect(lines.join(' ')).toBe('On me menace avec mes photos');
    expect(lines.length).toBeGreaterThan(1);
  });

  it('trop long, finit par des points de suspension', () => {
    const lines = wrapTitle('mot '.repeat(80).trim(), 560, 72);
    expect(lines).toHaveLength(4);
    expect(lines[3]).toMatch(/…$/);
  });
});

it('hors ligne : aucune fiche oubliée, aucune adresse en double', () => {
  for (const [, , , slug] of SEARCH.map((entry) => entry.value.split('/')).filter((parts) => parts.length === 4)) expect(OFFLINE.paths).toContain(`guides/${slug}`);
  expect(new Set(OFFLINE.paths).size).toBe(OFFLINE.paths.length);
});
