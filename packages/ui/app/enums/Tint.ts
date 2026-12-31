/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 14:44
 * @ Description: Tissu de fond d'un thème (police, maison, travail…). Choisi dans l'admin, jamais par le composant.
 */

export const Tint = {
  Indigo: 'indigo',
  Yellow: 'yellow',
  Green: 'green',
  Red: 'red',
  Violet: 'violet',
} as const;

export type Tint = (typeof Tint)[keyof typeof Tint];
