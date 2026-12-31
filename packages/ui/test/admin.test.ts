/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:10
 * @ Description: Règles de l'admin : tri, pages, ordre des blocs, blocs complets, publication.
 */

import { describe, expect, it } from 'vitest';
import { BlockKind } from '../app/enums/BlockKind';
import { WorkStatus } from '../app/enums/WorkStatus';
import { FRENCH_ADMIN_TEXTS } from '../app/composables/useAdminTexts';
import { blockComplete, blockSummary, createBlock, publishIssue, type Block } from '../app/utils/blocks';
import { nextSort, pageRange, sortRows, type DataColumn } from '../app/utils/data-column';
import { moveItem } from '../app/utils/move-item';

describe('tableau', () => {
  const COLUMNS: DataColumn<{ name: string; views: number }>[] = [{ key: 'name', label: 'Nom', value: (row) => row.name }, { key: 'views', label: 'Lectures', value: (row) => row.views }];
  const ROWS = [{ name: 'Zè', views: 9 }, { name: 'Épargne', views: 100 }, { name: 'eau', views: 20 }];

  it('un appui trie, un deuxième inverse, un troisième rend l\'ordre d\'origine', () => {
    const first = nextSort(null, 'name');
    const second = nextSort(first, 'name');
    expect([first, second, nextSort(second, 'name')]).toEqual([{ key: 'name', descending: false }, { key: 'name', descending: true }, null]);
    expect(nextSort(second, 'views')).toEqual({ key: 'views', descending: false });
  });

  it('trie sans se tromper d\'accent, de majuscule ni de nombre, et sans toucher à la liste reçue', () => {
    expect(sortRows(ROWS, COLUMNS, { key: 'name', descending: false }).map((row) => row.name)).toEqual(['eau', 'Épargne', 'Zè']);
    expect(sortRows(ROWS, COLUMNS, { key: 'views', descending: true }).map((row) => row.views)).toEqual([100, 20, 9]);
    expect(ROWS[0]?.name).toBe('Zè');
  });

  it.each([[1, 5, 12, { from: 1, to: 5, pages: 3 }], [3, 5, 12, { from: 11, to: 12, pages: 3 }], [1, 5, 0, { from: 0, to: 0, pages: 1 }], [2, 5, 10, { from: 6, to: 10, pages: 2 }]] as const)('page %s par %s sur %s', (page, size, total, expected) => {
    expect(pageRange(page, size, total)).toEqual(expected);
  });
});

describe('blocs', () => {
  const text: Block = { id: 'a', kind: BlockKind.Text, title: '', text: 'Bonjour' };
  const law: Block = { id: 'b', kind: BlockKind.Note, note: 'law', title: '', text: 'La loi dit' };
  const source: Block = { id: 'c', kind: BlockKind.Source, title: 'Code du travail', reference: '', to: '', checkedOn: '' };

  it('change un élément de place, sans perte', () => {
    expect(moveItem(['a', 'b', 'c'], 0, 2)).toEqual(['b', 'c', 'a']);
    expect(moveItem(['a', 'b', 'c'], 2, 0)).toEqual(['c', 'a', 'b']);
  });

  it.each(Object.values(BlockKind))('un bloc neuf « %s » est à compléter et sans résumé', (kind) => {
    const block = createBlock(kind, 'x');
    expect(blockComplete(block)).toBe(false);
    expect(blockSummary(block)).toBe('');
  });

  it('refuse un numéro qui n\'en est pas un et un lien dangereux', () => {
    const call = (number: string): Block => ({ id: 'd', kind: BlockKind.Call, number, label: 'Police' });
    expect([call('117'), call('+229 01 97 00 00 00'), call('police')].map(blockComplete)).toEqual([true, true, false]);
    expect([source, { ...source, to: 'https://sgg.gouv.bj' }, { ...source, to: 'javascript:alert(1)' }].map(blockComplete)).toEqual([true, true, false]);
  });

  it('ne publie ni fiche vide, ni bloc à compléter, ni loi sans source', () => {
    expect(publishIssue([])).toBe('empty');
    expect(publishIssue([text, createBlock(BlockKind.Steps, 'x')])).toBe('incomplete');
    expect(publishIssue([text, law])).toBe('noSource');
    expect(publishIssue([text, law, source])).toBeNull();
    expect(publishIssue([text])).toBeNull();
  });

  it('chaque nature et chaque état a son texte', () => {
    for (const kind of Object.values(BlockKind)) expect(FRENCH_ADMIN_TEXTS.blocks[kind].name).not.toBe('');
    for (const status of Object.values(WorkStatus)) expect(FRENCH_ADMIN_TEXTS.status[status]).not.toBe('');
  });
});
