/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:10
 * @ Description: Où en est un contenu ou une traduction, de l'absence à la publication.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 19:36 (lot F)
 */

export const WorkStatus = {
  /** Traduction pas encore écrite : les visiteurs voient le français. */
  Missing: 'missing',
  Draft: 'draft',
  /** Attend la relecture de quelqu'un d'autre. */
  Review: 'review',
  /** Traduction relue. */
  Valid: 'valid',
  /** Visible par tous. */
  Published: 'published',
  /** Visible par tous, avec un changement pas encore publié. */
  Changed: 'changed',
  /** Retiré du site, gardé dans l'admin. */
  Archived: 'archived',
  /** L'original a changé depuis. */
  Stale: 'stale',
} as const;

export type WorkStatus = (typeof WorkStatus)[keyof typeof WorkStatus];
