/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:10
 * @ Description: Textes des composants de l'admin. Séparés de useUiTexts : les visiteurs ne les téléchargent pas.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 19:36 (lot F)
 */

import { BlockKind } from '../enums/BlockKind';
import { WorkStatus } from '../enums/WorkStatus';

export const FRENCH_ADMIN_TEXTS = {
  // Tableaux
  sortBy: 'Trier par {name}',
  selectAll: 'Tout choisir sur cette page',
  selectRow: 'Choisir {name}',
  selected: 'Choix : {count}',
  clearSelection: 'Ne rien choisir',
  emptyTable: 'Rien à montrer ici',
  range: '{from} à {to} sur {total}',
  page: 'Page {page} sur {pages}',
  previousPage: 'Page précédente',
  nextPage: 'Page suivante',

  // États
  status: {
    [WorkStatus.Missing]: 'Manquant',
    [WorkStatus.Draft]: 'Brouillon',
    [WorkStatus.Review]: 'En relecture',
    [WorkStatus.Valid]: 'Validé',
    [WorkStatus.Published]: 'Publié',
    [WorkStatus.Changed]: 'Changé, pas publié',
    [WorkStatus.Archived]: 'Retiré du site',
    [WorkStatus.Stale]: 'À revoir',
  } as Record<WorkStatus, string>,

  // Éditeur de blocs
  blocks: {
    [BlockKind.Text]: { name: 'Texte', hint: 'Un paragraphe, avec ou sans titre' },
    [BlockKind.Steps]: { name: 'Étapes', hint: 'Quoi faire, dans l\'ordre' },
    [BlockKind.Note]: { name: 'Encadré', hint: 'La loi, un conseil, un danger' },
    [BlockKind.DoDont]: { name: 'À faire, à éviter', hint: 'Deux listes côte à côte' },
    [BlockKind.Facts]: { name: 'Chiffres', hint: 'Délai, montant, durée' },
    [BlockKind.Question]: { name: 'Question', hint: 'La réponse se déplie' },
    [BlockKind.Call]: { name: 'Numéro à appeler', hint: 'Un appui et ça sonne' },
    [BlockKind.Source]: { name: 'Source', hint: 'Le texte officiel' },
  } as Record<BlockKind, { name: string; hint: string }>,
  addBlock: 'Ajouter un bloc',
  noBlock: 'Cette fiche est vide',
  noBlockHint: 'Ajoute un premier bloc : les étapes, par exemple.',
  edit: 'Modifier',
  fold: 'Replier',
  moveUp: 'Monter',
  moveDown: 'Descendre',
  duplicate: 'Copier le bloc',
  remove: 'Retirer',
  incomplete: 'À compléter',
  blockRemoved: 'Bloc retiré : {name}.',
  moved: '{name} : place {place} sur {total}.',
  add: 'Ajouter',
  item: '{name} {number}',
  title: 'Titre',
  text: 'Texte',
  noteKind: 'Nature',
  step: 'Étape',
  toDoItem: 'À faire',
  toAvoidItem: 'À éviter',
  fact: 'Chiffre',
  factValue: 'Chiffre',
  factLabel: 'Ce qu\'il veut dire',
  question: 'Question',
  answer: 'Réponse',
  phone: 'Numéro',
  service: 'Service joint',
  sourceTitle: 'Titre du texte officiel',
  reference: 'Article',
  link: 'Adresse du texte',
  checkedOn: 'Vérifié le',

  // Enregistrer et publier
  unsaved: 'Pas encore enregistré',
  allSaved: 'Tout est enregistré',
  save: 'Enregistrer',
  saved: 'Enregistré',
  publish: 'Publier',
  published: 'Publié',
  issueEmpty: 'Ajoute au moins un bloc.',
  issueIncomplete: 'Complète les blocs marqués «\u00A0À compléter\u00A0».',
  issueNoSource: 'Cette fiche cite la loi : ajoute un bloc «\u00A0Source\u00A0».',

  // Traductions
  original: 'Texte d\'origine',
  translationIn: 'En {language}',
  staleHint: 'Le texte d\'origine a changé. Relis la traduction, puis valide-la.',
  missingHint: 'Sans traduction, les visiteurs voient le texte d\'origine.',
  validate: 'Valider',
  validated: 'Validé',
  writeFirst: 'Écris d\'abord la traduction.',
  letters: 'Lettres et tons',
  progress: '{value} sur {max}',
};

export type AdminTexts = typeof FRENCH_ADMIN_TEXTS;

/** Textes de l'admin, partagés et remplaçables. */
export function useAdminTexts(): Ref<AdminTexts> {
  return useState<AdminTexts>('lafia-admin-texts', () => ({ ...FRENCH_ADMIN_TEXTS }));
}
