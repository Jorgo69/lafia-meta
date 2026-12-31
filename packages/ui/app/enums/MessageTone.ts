/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 16:30
 * @ Description: Sens d'un message : règle l'icône, la couleur et la façon de l'annoncer.
 */

export const MessageTone = {
  Success: 'success',
  Info: 'info',
  Warning: 'warning',
  Danger: 'danger',
} as const;

export type MessageTone = (typeof MessageTone)[keyof typeof MessageTone];
