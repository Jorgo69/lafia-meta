/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 14:44
 * @ Description: Nature d'un encadré dans une fiche : règle l'icône, la couleur et le titre par défaut.
 */

export const NoteKind = {
  Law: 'law',
  Tip: 'tip',
  Warning: 'warning',
  Danger: 'danger',
} as const;

export type NoteKind = (typeof NoteKind)[keyof typeof NoteKind];
