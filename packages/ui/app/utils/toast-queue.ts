/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 16:30
 * @ Description: File des messages passagers : pas de doublon, et jamais plus que l'écran n'en supporte.
 */

import { MessageTone } from '../enums/MessageTone';
import { TOAST_ACTION_DURATION_MS, TOAST_DURATION_MS, TOAST_MAX } from '../tokens/behavior';

export interface Toast {
  id: number;
  tone: MessageTone;
  title: string;
  text?: string;
  /** Action proposée (« Annuler ») ; elle ferme le message. */
  action?: { label: string; run: () => unknown };
}

/** Ajoute un message : le même déjà affiché est remplacé, le plus ancien laisse sa place. */
export function addToast(shown: readonly Toast[], toast: Toast): Toast[] {
  const others = shown.filter((other) => other.tone !== toast.tone || other.title !== toast.title || other.text !== toast.text);

  return [...others, toast].slice(-TOAST_MAX);
}

/** Temps d'affichage : une erreur reste jusqu'à ce qu'on la ferme, une action laisse le temps de décider. */
export function toastDuration(toast: Toast): number {
  if (toast.tone === MessageTone.Danger) return Number.POSITIVE_INFINITY;

  return toast.action ? TOAST_ACTION_DURATION_MS : TOAST_DURATION_MS;
}
