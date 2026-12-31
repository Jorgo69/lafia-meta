/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 14:44
 * @ Description: Taille d'une icône ; les mesures sont dans measures.css.
 */

export const IconSize = {
  /** Dans un texte ou un petit bouton. */
  Small: 'sm',
  /** D'habitude. */
  Medium: 'md',
  /** Écoute. */
  Large: 'lg',
  /** Réponse en carte, écran vide. */
  Huge: 'xl',
} as const;

export type IconSize = (typeof IconSize)[keyof typeof IconSize];
