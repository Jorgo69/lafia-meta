/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Hauteur d'un bouton : 44 px dans une carte, 56 px d'habitude, 64 px pour l'urgence.
 */

export const ButtonSize = {
  Small: 'sm',
  Medium: 'md',
  Large: 'lg',
} as const;

export type ButtonSize = (typeof ButtonSize)[keyof typeof ButtonSize];
