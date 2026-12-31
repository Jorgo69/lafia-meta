/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Colonnes de la liste d'une nature, tirées de ses champs : le nom, puis deux champs parlants, l'état et la confirmation.
 */

import type { ContentType, EntryRow } from '#shared/types/admin';
import type { DataColumn } from '@lafia/ui/app/utils/data-column';

/** Natures de champ qui se lisent bien dans une case. */
const SHORT = ['text', 'phone', 'phones', 'dial', 'reference'];
const EXTRA = 2;

/**
 * @param type - nature affichée
 * @param nameOf - nom lisible d'un lien
 */
export function entryColumns(type: ContentType, nameOf: (type: string, slug: string) => string): DataColumn<EntryRow>[] {
  const extra = type.fields.slice(1).filter((field) => SHORT.includes(field.kind)).slice(0, EXTRA).map((field) => ({
    key: field.name,
    label: field.label,
    sortable: true,
    value: (row: EntryRow): string => {
      const value = row.data[field.name];

      return field.of ? nameOf(field.of, String(value ?? '')) : [value ?? ''].flat().join(', ');
    },
  }));

  return [
    { key: 'name', label: SCREEN.entries.name, value: (row) => entryName(type, row.data), sortable: true },
    ...extra,
    { key: 'status', label: SCREEN.entries.status, value: (row) => row.status, sortable: true },
    ...(type.confirmed ? [{ key: 'checked', label: SCREEN.entries.checked, value: (row: EntryRow) => row.checkedOn, sortable: true }] : []),
  ];
}
