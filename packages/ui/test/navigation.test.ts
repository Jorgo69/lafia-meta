/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:00
 * @ Description: Entrée du menu allumée selon la page affichée.
 */

import { expect, it } from 'vitest';
import { activeEntry, type NavEntry } from '../app/utils/nav-entry';

const entries: NavEntry[] = [{ to: '/', label: 'Accueil', icon: 'house' }, { to: '/citoyen', label: '229 Citoyen', icon: 'scale' }, { to: '/citoyen/lois', label: 'Lois', icon: 'landmark' }];

it.each([
  ['/', '/'], ['/citoyen', '/citoyen'], ['/citoyen/', '/citoyen'], ['/citoyen/police/route', '/citoyen'], ['/citoyen/lois/2026-18', '/citoyen/lois'],
  // Ni un nom qui commence pareil, ni une page hors menu n'allument quoi que ce soit
  ['/citoyennete', ''], ['/inconnue', ''],
])('%s allume « %s »', (path, expected) => {
  expect(activeEntry(path, entries)).toBe(expected);
});
