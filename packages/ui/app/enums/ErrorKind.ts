/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 16:30
 * @ Description: Pourquoi un écran ne s'affiche pas : règle le texte, l'image et ce que la personne peut faire.
 */

export const ErrorKind = {
  /** Pas d'internet. */
  Offline: 'offline',
  /** Page ou fiche absente : réessayer ne changerait rien. */
  NotFound: 'notFound',
  /** Trop de monde, ou travaux en cours. */
  Busy: 'busy',
  /** Panne chez nous. */
  Server: 'server',
} as const;

export type ErrorKind = (typeof ErrorKind)[keyof typeof ErrorKind];
