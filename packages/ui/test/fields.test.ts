/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 13:10
 * @ Description: Règles de saisie : téléphone béninois, recherche tolérante, contrôle des champs, dessin d'un champ, textes complets.
 */

import { describe, expect, it } from 'vitest';
import { InputKind } from '../app/enums/InputKind';
import { formatBeninPhone, isOldBeninPhone, toBeninE164 } from '../app/utils/benin-phone';
import { fieldClass } from '../app/utils/field-class';
import { fieldIssue } from '../app/utils/field-issue';
import { fillText } from '../app/utils/fill-text';
import { matchesSearch, toSearchText } from '../app/utils/search-text';

describe('téléphone béninois', () => {
  it.each([
    ['0197123456', '01 97 12 34 56', '+2290197123456'],
    ['+229 01 97 12 34 56', '01 97 12 34 56', '+2290197123456'],
    ['002290197123456', '01 97 12 34 56', '+2290197123456'],
    ['97123456', '97 12 34 56', '+2290197123456'],
    ['+22997123456', '97 12 34 56', '+2290197123456'],
    ['01971234', '01 97 12 34', ''],
    ['0297123456', '02 97 12 34 56', ''],
    ['', '', ''],
  ])('%s', (typed, shown, sent) => {
    expect(formatBeninPhone(typed)).toBe(shown);
    expect(toBeninE164(typed)).toBe(sent);
  });

  it('un nouveau numéro incomplet n\'est pas pris pour un ancien', () => {
    expect(isOldBeninPhone('97123456')).toBe(true);
    expect(isOldBeninPhone('01971234')).toBe(false);
  });
});

describe('recherche', () => {
  it.each([
    ['Mon propriétaire veut me chasser', 'proprietaire', true],
    ['Mon propriétaire veut me chasser', 'CHASSER mon', true],
    ['Abomey-Calavi', 'abomey calavi', true],
    ['L\'héritage', 'l heritage', true],
    ['Ɖagbe ɔ̀ɖé', 'dagbe ode', true],
    ['Ẹ̀tọ́ mi', 'eto', true],
    ['Acheter une parcelle', 'loyer', false],
  ])('« %s » avec « %s » : %s', (text, query, found) => {
    expect(matchesSearch(text, query)).toBe(found);
  });

  it('une recherche vide garde tout', () => {
    expect(matchesSearch('Loyer', '  ')).toBe(true);
    expect(toSearchText('  Sèmè-Podji ')).toBe('seme podji');
  });
});

describe('contrôle d\'un champ', () => {
  it.each([
    ['', InputKind.Text, true, 'required'], ['   ', InputKind.Text, true, 'required'], ['', InputKind.Email, false, null],
    ['awa@', InputKind.Email, true, 'email'], ['awa@gmail.com', InputKind.Email, true, null],
    ['lafia.bj', InputKind.Url, true, 'url'], ['javascript:alert(1)', InputKind.Url, true, 'url'], ['https://lafia.bj', InputKind.Url, true, null],
  ] as const)('« %s » (%s, obligatoire %s) : %s', (value, kind, required, issue) => {
    expect(fieldIssue(value, kind, required)).toBe(issue);
  });

  it('désactivé : pointillés, sans survol ; en erreur : bord rouge', () => {
    expect(fieldClass({ invalid: false, disabled: true })).toContain('border-dashed');
    expect(fieldClass({ invalid: false, disabled: true })).not.toContain('hov:');
    expect(fieldClass({ invalid: true, disabled: false }).split(' ')).toContain('border-on-danger');
    expect(fieldClass({ invalid: true, disabled: false }).split(' ')).not.toContain('border-line-strong');
  });
});

it('un texte à trous se remplit, un trou inconnu reste visible', () => {
  expect(fillText('{current} sur {max}', { current: 0, max: 5 })).toBe('0 sur 5');
  expect(fillText('Rien pour {query}', {})).toBe('Rien pour {query}');
});
