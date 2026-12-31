/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Valeurs d'un contenu : compléter ce qui manque, nommer un élément, trouver sa page sur le site.
 */

import type { ContentField, ContentType, EntryData, EntryStatus } from '#shared/types/admin';
import { WorkStatus } from '@lafia/ui/app/enums/WorkStatus';

/** Repère d'un élément pas encore enregistré, dans l'adresse de la page. */
export const NEW_ENTRY = 'nouveau';

/** Valeur d'un champ vide. */
export function emptyValue(field: ContentField): unknown {
  if (field.kind === 'boolean') return false;
  if (field.kind === 'map') return {};

  return ['rows', 'lines', 'phones', 'references', 'blocks'].includes(field.kind) ? [] : '';
}

/** Donne une valeur à chaque champ : un champ ajouté plus tard manque dans les anciens contenus. */
export function fillData(fields: readonly ContentField[], data: EntryData): EntryData {
  return Object.fromEntries(fields.map((field) => {
    const value = data[field.name] ?? emptyValue(field);
    // PHP écrit de la même façon une liste vide et un objet vide
    if (field.kind === 'map' && Array.isArray(value)) return [field.name, {}];

    return [field.name, field.kind === 'rows' ? (value as EntryData[]).map((row) => fillData(field.fields, row)) : value];
  }));
}

/** Nom d'un élément : son premier champ. */
export function entryName(type: ContentType, data: EntryData): string {
  return (type.single ? type.label : String(data[type.fields[0]?.name ?? ''] ?? '')) || SCREEN.entries.unnamed;
}

export const STATUS: Record<EntryStatus, WorkStatus> = {
  draft: WorkStatus.Draft, published: WorkStatus.Published, changed: WorkStatus.Changed, archived: WorkStatus.Archived,
};

/** Page du site où l'élément se voit. */
export function sitePage(type: string, slug: string, data: EntryData): string {
  if (type === 'guide') return `/citoyen/${String(data.topic)}/${slug}`;
  if (type === 'topic') return `/citoyen/${slug}`;
  if (type === 'page') return `/plus/${slug}`;
  const pages: Record<string, string> = { citizen: '/citoyen', law: '/citoyen/lois', ussd: '/ussd', 'ussd-code': '/ussd', network: '/ussd', pharmacies: '/pharmacies', pharmacy: '/pharmacies', tips: '/conseils', tip: '/conseils', 'tip-category': '/conseils', more: '/plus', emergency: '/urgences', 'emergency-number': '/urgences', 'emergency-group': '/urgences', 'fire-station': '/urgences' };

  return pages[type] ?? '/';
}
