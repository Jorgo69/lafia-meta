/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 16:30
 * @ Description: Décide si un panneau tiré vers le bas se ferme ou revient en place.
 */

import { SWIPE_CLOSE_RATIO, SWIPE_CLOSE_SPEED } from '../tokens/behavior';

/**
 * Vrai si le geste ferme le panneau : tiré assez loin, ou d'un coup rapide.
 * @param distance - déplacement vers le bas, en pixels
 * @param duration - durée du geste, en millisecondes
 * @param height - hauteur du panneau, en pixels
 */
export function swipeCloses(distance: number, duration: number, height: number): boolean {
  if (distance <= 0 || height <= 0) return false;

  return distance > height * SWIPE_CLOSE_RATIO || distance / Math.max(duration, 1) > SWIPE_CLOSE_SPEED;
}
