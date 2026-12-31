/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Illustrations cousues disponibles.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 16:30 (lot 5 : retours et fenêtres)
 */

export const IllustrationName = {
  Hello: 'hello',
  Police: 'police',
  Home: 'home',
  Work: 'work',
  Family: 'family',
  Scam: 'scam',
  Health: 'health',
  /** Panier vide : rien à montrer. */
  Empty: 'empty',
  /** Fil coupé : pas d'internet, ou panne. */
  Cut: 'cut',
  /** Panneau de chemin : page introuvable. */
  Lost: 'lost',
} as const;

export type IllustrationName = (typeof IllustrationName)[keyof typeof IllustrationName];
