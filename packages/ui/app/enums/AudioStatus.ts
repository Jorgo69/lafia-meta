/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Étapes de la lecture d'un audio : à écouter, en chargement, en lecture, en pause.
 */

export const AudioStatus = {
  Idle: 'idle',
  Loading: 'loading',
  Playing: 'playing',
  Paused: 'paused',
} as const;

export type AudioStatus = (typeof AudioStatus)[keyof typeof AudioStatus];
