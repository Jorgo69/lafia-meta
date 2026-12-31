/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 14:44
 * @ Description: Sens d'un badge. Le texte et l'icône disent la même chose : jamais la couleur seule.
 */

export const BadgeTone = {
  /** Simple précision : durée, nombre. */
  Neutral: 'neutral',
  /** Vérifié, ouvert. */
  Success: 'success',
  /** À venir, bientôt fermé. */
  Warning: 'warning',
  /** Fermé, périmé. */
  Danger: 'danger',
  /** Nouveau, loi. */
  Info: 'info',
} as const;

export type BadgeTone = (typeof BadgeTone)[keyof typeof BadgeTone];
