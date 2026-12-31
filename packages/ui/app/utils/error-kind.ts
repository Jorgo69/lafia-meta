/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 16:30
 * @ Description: Traduit un code technique en situation simple. Le code lui-même n'est jamais montré.
 */

import { ErrorKind } from '../enums/ErrorKind';

/**
 * Situation correspondant à un échec.
 * @param status - code HTTP ; absent ou 0 quand la réponse n'est jamais arrivée
 * @param online - ce que dit le téléphone de sa connexion
 */
export function errorKind(status: number | undefined, online = true): ErrorKind {
  // Sans réponse du serveur, c'est la connexion, même si le téléphone se croit en ligne
  if (!online || !status) return ErrorKind.Offline;
  if (status === 404 || status === 410) return ErrorKind.NotFound;
  if (status === 429 || status === 503) return ErrorKind.Busy;

  return ErrorKind.Server;
}
