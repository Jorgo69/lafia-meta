/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:30
 * @ Description: Contenu embarqué : adresses justes et uniques, recherche avec les mots des gens, secours toujours là.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 17:55 (écrans, lot B)
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 18:20 (écrans, lot C)
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 20:10 (écrans, lot D)
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 21:00 (écrans, lot E)
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 19:36 (lot F)
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:07 (langues)
 */

import { describe, expect, it } from 'vitest';
import { blockComplete } from '@lafia/ui/app/utils/blocks';
import { filterOptions } from '@lafia/ui/app/utils/search-text';
import { ICONS } from '@lafia/ui/app/tokens/icons.generated';
import { CITIZEN, guideOf, HOME, MORE, PAGES, PHARMACIES, SEARCH, TIPS, USSD } from './saved-content';
import { readKept, toggleKept } from '../shared/utils/kept-guides';
import { SITE_FALLBACK } from '../shared/utils/site-fallback';

const first = (query: string) => filterOptions(SEARCH, query)[0]?.value;

describe('recherche', () => {
  it.each([
    ['loyer', '/citoyen/maison-terrain/louer'], ['patron', '/citoyen/travail/salaire-impaye'], ['SALAIRE', '/citoyen/travail/salaire-impaye'],
    ['momo', '/citoyen/argent-arnaques/arnaque-mobile-money'], ['heritage', '/citoyen/famille-violences/deces-heritage'], ['ambulance', '/urgences'], ['138', '/urgences'], ['nudes', '/citoyen/argent-arnaques/chantage-photos'],
  ])('« %s » mène à %s', (query, expected) => {
    expect(first(query)).toBe(expected);
  });

  it('le nom de la page passe avant ses autres mots', () => {
    const labels = filterOptions(SEARCH, 'police').map((entry) => entry.label);
    expect(labels.indexOf('La police m\'arrête sur la route')).toBeLessThan(labels.indexOf('Numéros d\'urgence'));
  });

  it('une recherche vide ou inconnue ne propose rien', () => {
    expect(filterOptions(SEARCH, '  ')).toEqual([]);
    expect(filterOptions(SEARCH, 'zzzz')).toEqual([]);
  });
});

describe('contenu', () => {
  it('les 20 fiches sont là, chaque adresse est unique', () => {
    const addresses = SEARCH.map((entry) => entry.value);
    expect(addresses.filter((address) => address.split('/').length === 4)).toHaveLength(20);
    expect(new Set(addresses).size).toBe(addresses.length);
  });

  it('chaque fiche se range sous une rubrique de l\'accueil, avec une icône connue', () => {
    const topics = HOME.topics.map((topic) => topic.to);
    for (const entry of SEARCH.filter((item) => item.value.split('/').length === 4)) expect(topics).toContain(entry.value.slice(0, entry.value.lastIndexOf('/')));
    for (const entry of SEARCH) expect(ICONS).toHaveProperty(entry.icon ?? '');
  });

  it('le site embarque des numéros d\'urgence, marqués « à confirmer »', () => {
    expect(SITE_FALLBACK.emergency.numbers.map((item) => item.number)).toEqual(['118', '117', '112']);
    expect(SITE_FALLBACK.emergency.numbers.every((item) => item.checkedOn === '')).toBe(true);
  });

  it('aucun numéro en double, tous composables', () => {
    const { numbers, groups } = SITE_FALLBACK.emergency;
    const all = [...numbers, ...groups.flatMap((group) => group.numbers)].map((item) => item.number);
    expect(new Set(all).size).toBe(all.length);
    for (const number of all) expect(number).toMatch(/^\d{3}$/);
  });
});

describe('pompiers par commune', () => {
  const { stations } = SITE_FALLBACK.emergency.fireStations;

  it('les 26 centres sont là, chacun avec ses trois réseaux : 78 numéros à dix chiffres', () => {
    expect(new Set(stations.map((station) => station.name)).size).toBe(26);
    const numbers = stations.flatMap((station) => [station.mtn, station.moov, station.celtiis]);
    expect(numbers).toHaveLength(78);
    for (const number of numbers) expect(number.replaceAll(' ', '')).toMatch(/^01\d{8}$/);
  });

  it('un seul numéro revient deux fois, comme dans la liste reçue (Pobè et Bohicon) : à vérifier', () => {
    const numbers = stations.flatMap((station) => [station.mtn, station.moov, station.celtiis]);
    expect(numbers.filter((number, index) => numbers.indexOf(number) !== index)).toHaveLength(1);
  });
});

describe('229 Citoyen', () => {
  const slugs = SEARCH.map((entry) => entry.value.split('/')).filter((parts) => parts.length === 4).map((parts) => parts[3] ?? '');

  it('chaque fiche s\'ouvre, dit qu\'elle n\'est pas vérifiée, et ne se conseille pas elle-même', () => {
    for (const slug of slugs) {
      const guide = guideOf(slug);
      expect(guide?.verified, slug).toBe(false);
      expect(guide?.related.map((item) => item.to), slug).not.toContain(`${guide?.topic.to}/${slug}`);
    }
    expect(guideOf('nimporte')).toBeUndefined();
  });

  it('les situations dangereuses ont des numéros et la sortie rapide', () => {
    for (const slug of ['viol', 'violences-maison', 'enfant-danger', 'chantage-photos']) {
      expect(guideOf(slug)?.sensitive, slug).toBe(true);
      expect(guideOf(slug)?.numbers.length, slug).toBeGreaterThan(0);
    }
  });

  it('les lois mènent au site officiel', () => {
    for (const law of CITIZEN.laws) expect(law.to).toMatch(/^https:\/\/sgg\.gouv\.bj\/doc\/loi-/);
  });
});

describe('services', () => {
  const codes = USSD.networks.flatMap((network) => network.groups.flatMap((group) => group.codes));

  it('chaque code se compose, et aucun ne demande un code secret ou un montant', () => {
    for (const item of codes) expect(item.dial ?? item.code).toMatch(/^\*\d{3}(\*\d+)*(#|\*)$/);
    expect(JSON.stringify(codes)).not.toMatch(/secret|montant|\{\w/i);
  });

  it('aucun code n\'est dit confirmé tant que l\'équipe ne l\'a pas fait', () => {
    expect(codes.every((item) => item.checkedOn === '')).toBe(true);
  });

  it('177 pharmacies, sans doublon, toutes joignables', () => {
    expect(new Set(PHARMACIES.pharmacies.map((item) => `${item.commune} ${item.name}`)).size).toBe(177);
    for (const item of PHARMACIES.pharmacies) {
      expect(item.phones.length, item.name).toBeGreaterThan(0);
      for (const phone of item.phones) expect(phone, item.name).toMatch(/^01( \d{2}){4}$/);
    }
  });

  it('chaque conseil a un thème connu, et ses liens restent dans le site', () => {
    const themes = TIPS.categories.map((item) => item.value);
    for (const tip of TIPS.tips) {
      expect(themes).toContain(tip.category);
      expect(tip.to ?? '/').toMatch(/^\//);
    }
  });
});

describe('plus', () => {
  it('chaque page d\'information a son lien, et chaque lien sa page', () => {
    const links = MORE.groups.flatMap((group) => group.links).map((link) => link.to).filter((to) => to.startsWith('/plus/'));
    // « Aider » est un écran, pas une page écrite dans l'admin
    expect(links.map((to) => to.replace('/plus/', '')).sort()).toEqual(['aider', ...Object.keys(PAGES)].sort());
    for (const page of Object.values(PAGES)) expect(page.blocks.every(blockComplete), page.title).toBe(true);
  });

  it('fiches gardées : la dernière en premier, jamais deux fois', () => {
    const list = toggleKept(toggleKept([], '/citoyen/a', true), '/citoyen/b', true);
    expect(list).toEqual(['/citoyen/b', '/citoyen/a']);
    expect(toggleKept(list, '/citoyen/a', true)).toEqual(['/citoyen/a', '/citoyen/b']);
    expect(toggleKept(list, '/citoyen/b', false)).toEqual(['/citoyen/a']);
  });

  it.each([[null], ['abîmé'], ['{}'], ['"texte"']])('mémoire illisible (%s) : liste vide', (raw) => {
    expect(readKept(raw)).toEqual([]);
  });

  it('une adresse glissée à la main dans la mémoire est ignorée', () => {
    expect(readKept('["/citoyen/a", 3, "https://ailleurs.example", "javascript:1"]')).toEqual(['/citoyen/a']);
  });
});
