/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:10
 * @ Description: Blocs dont une fiche est faite. En ajouter un demande : son type (utils/blocks.ts), son formulaire (LaBlockForm) et son affichage (LaBlockView).
 */

export const BlockKind = {
  Text: 'text',
  Steps: 'steps',
  Note: 'note',
  DoDont: 'doDont',
  Facts: 'facts',
  Question: 'question',
  Call: 'call',
  Source: 'source',
} as const;

export type BlockKind = (typeof BlockKind)[keyof typeof BlockKind];
