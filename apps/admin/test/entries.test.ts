/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Tests des contenus : champs complétés, noms, colonnes, page du site.
 */

import type { ContentField, ContentType, EntryRow } from '../shared/types/admin';
import { describe, expect, it } from 'vitest';
import { entryColumns } from '../app/utils/entry-columns';
import { entryName, fillData, sitePage } from '../app/utils/entry-data';
import { SCREEN } from '../app/utils/screen-texts';

/** Champ d'essai : seuls sa nature et son nom comptent ici. */
const field = (name: string, kind: ContentField['kind'], more: Partial<ContentField> = {}): ContentField => ({ name, kind, label: name, help: '', required: true, of: null, fields: [], ...more }) as ContentField;
const type = (fields: ContentField[], more: Partial<ContentType> = {}): ContentType => ({ type: 'tip', label: 'Conseils', group: 'Tous les jours', help: '', single: false, confirmed: false, fields, ...more }) as ContentType;
const row = (data: Record<string, unknown>): EntryRow => ({ id: '1', slug: 'un', status: 'published', checkedOn: '', data }) as unknown as EntryRow;

describe('champs complétés', () => {
  it('donne une valeur vide de la bonne forme à chaque champ absent', () => {
    expect(fillData([field('title', 'text'), field('shown', 'boolean'), field('phones', 'phones'), field('words', 'map')], {})).toEqual({ title: '', shown: false, phones: [], words: {} });
  });

  it('lit comme un objet la liste vide que PHP écrit pour un objet vide', () => {
    expect(fillData([field('words', 'map')], { words: [] })).toEqual({ words: {} });
  });

  it('complète aussi les lignes, et laisse de côté ce que le modèle ne connaît plus', () => {
    const rows = field('steps', 'rows', { fields: [field('title', 'text'), field('text', 'text')] });
    expect(fillData([rows], { steps: [{ title: 'Un' }], old: 'x' })).toEqual({ steps: [{ title: 'Un', text: '' }] });
  });
});

describe('noms et pages', () => {
  it('prend le premier champ, le nom de la page pour un élément unique, sinon « Sans nom »', () => {
    const fields = [field('title', 'text')];
    expect(entryName(type(fields), { title: 'Feu' })).toBe('Feu');
    expect(entryName(type(fields, { single: true }), { title: 'Feu' })).toBe('Conseils');
    expect(entryName(type(fields), {})).toBe(SCREEN.entries.unnamed);
  });

  it('mène à la bonne page du site, à l\'accueil quand l\'élément n\'en a pas', () => {
    expect(sitePage('guide', 'loyer', { topic: 'logement' })).toBe('/citoyen/logement/loyer');
    expect(sitePage('fire-station', 'abomey', {})).toBe('/urgences');
    expect(sitePage('theme', 'theme', {})).toBe('/');
  });
});

describe('colonnes', () => {
  it('montre le nom, deux champs courts au plus, l\'état, et la confirmation si la nature en a une', () => {
    const fields = [field('title', 'text'), field('text', 'longText'), field('number', 'phone'), field('category', 'reference', { of: 'tip-category' }), field('extra', 'text')] as ContentField[];
    expect(entryColumns(type(fields), () => '').map((column) => column.key)).toEqual(['name', 'number', 'category', 'status']);
    expect(entryColumns(type(fields, { confirmed: true }), () => '').at(-1)?.key).toBe('checked');
  });

  it('écrit le nom d\'un lien, pas son code, et met les numéros côte à côte', () => {
    const columns = entryColumns(type([field('title', 'text'), field('category', 'reference', { of: 'tip-category' }), field('phones', 'phones')]), (_, slug) => slug.toUpperCase());
    expect(columns.slice(1, 3).map((column) => column.value(row({ category: 'maison', phones: ['118', '117'] })))).toEqual(['MAISON', '118, 117']);
  });
});
