/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 14:44
 * @ Description: Règles d'affichage : adresses acceptées ou refusées, dessin complet pour chaque badge, encadré et tissu.
 */

import { describe, expect, it } from 'vitest';
import { BadgeTone } from '../app/enums/BadgeTone';
import { NoteKind } from '../app/enums/NoteKind';
import { Tint } from '../app/enums/Tint';
import { linkKind } from '../app/utils/link-kind';
import { BADGE, NOTE, TINT } from '../app/utils/surface-class';

describe('adresses venues de l\'admin', () => {
  it.each([
    ['https://sgg.gouv.bj', 'external'], ['HTTP://site.bj', 'external'], ['tel:117', 'device'], ['mailto:a@b.bj', 'device'], ['/fiches/11', 'internal'], ['#aide', 'internal'],
    ['javascript:alert(1)', 'unsafe'], [' javascript:alert(1)', 'unsafe'], ['data:text/html,x', 'unsafe'], ['//ailleurs.com', 'unsafe'], ['/\\ailleurs.com', 'unsafe'], ['', 'unsafe'],
  ])('%s : %s', (to, expected) => {
    expect(linkKind(to)).toBe(expected);
  });
});

it('chaque badge, encadré et tissu a son fond et son texte', () => {
  const looks = [...Object.values(BadgeTone).map((tone) => BADGE[tone]), ...Object.values(NoteKind).map((kind) => NOTE[kind]), ...Object.values(Tint).map((tint) => TINT[tint])];
  for (const look of looks) expect(look).toMatch(/bg-\S+ text-\S+/);
});
