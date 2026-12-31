/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 16:30
 * @ Description: Forme du contenu attendu : la place est gardée, rien ne saute quand il arrive.
 */

export const LoadingKind = {
  Rows: 'rows',
  Cards: 'cards',
  Guide: 'guide',
} as const;

export type LoadingKind = (typeof LoadingKind)[keyof typeof LoadingKind];
