/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Étapes d'une action lancée par un bouton : repos, en attente, réussie, échouée.
 */

export const ActionStatus = {
  Idle: 'idle',
  Pending: 'pending',
  Done: 'done',
  Failed: 'failed',
} as const;

export type ActionStatus = (typeof ActionStatus)[keyof typeof ActionStatus];
