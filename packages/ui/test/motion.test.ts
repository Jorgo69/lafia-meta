/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 18:20
 * @ Description: Sens des changements d'écran.
 */

import { describe, expect, it } from 'vitest';
import { pageMove } from '../app/utils/page-move';

describe('sens du mouvement', () => {
  it.each([
    ['/', '/citoyen', 0, false, 'forward'], ['/citoyen', '/citoyen/travail', 0, false, 'forward'], ['/citoyen/travail', '/pharmacies', 0, false, 'forward'],
    ['/citoyen/travail', '/citoyen', 0, false, 'back'], ['/pharmacies', '/', 0, false, 'back'], ['/', '/plus', 0, true, 'switch'],
    ['/citoyen', '/', -1, false, 'back'], ['/', '/citoyen', 1, false, 'forward'],
  ] as const)('%s vers %s (historique %s, menu %s) : %s', (from, to, step, menu, expected) => {
    expect(pageMove(from, to, step, menu)).toBe(expected);
  });
});
