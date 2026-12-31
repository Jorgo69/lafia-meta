/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 13:10
 * @ Description: Dessin de tout ce qui se remplit ou se choisit (champ, ligne de choix, pastille, liste ouverte), à un seul endroit.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
 */

import { cn } from './cn';

/** Anneau de focus, le même que celui des boutons. */
const RING = 'outline-focus foc:outline-halo foc:outline-offset-halo foc:outline-solid';

/** Champ : bord de 2 px. L'erreur change le bord ET affiche une icône avec un texte (LaField). */
const FIELD = 'w-full rounded-lg border-frame border-line-strong bg-page text-body text-ink transition-colors duration-fast';
const FIELD_LIVE = 'hov:border-ink foc-in:border-action foc-in:outline-halo foc-in:outline-offset-halo foc-in:outline-solid outline-focus';
const FIELD_OFF = 'cursor-not-allowed border-dashed bg-sunken text-muted';

/**
 * Cadre d'un champ, d'un texte long, d'une recherche ou d'un bouton qui ouvre une liste.
 * @param state - en erreur, désactivé
 */
export function fieldClass(state: { invalid: boolean; disabled: boolean }): string {
  if (state.disabled) return cn(FIELD, FIELD_OFF);

  return cn(FIELD, FIELD_LIVE, state.invalid && 'border-on-danger hov:border-on-danger foc-in:border-on-danger');
}

/** Zone de saisie à l'intérieur du cadre : transparente, le cadre porte le dessin. */
export const FIELD_INNER = 'h-full min-w-0 flex-1 bg-transparent text-body text-ink outline-none placeholder:text-muted disabled:cursor-not-allowed disabled:text-muted';

/** Ligne de choix (bouton radio) : toute la ligne se touche, le choix se voit au bord doublé, au fond et à la pastille. */
export const CHOICE_ROW = 'flex min-h-tall cursor-pointer items-center gap-item rounded-lg border-frame border-line-strong bg-page px-inner py-near transition-colors duration-fast outline-focus hov:border-ink has-focus-visible:outline-halo has-focus-visible:outline-offset-halo has-focus-visible:outline-solid has-data-[state=checked]:border-action has-data-[state=checked]:inset-ring-frame has-data-[state=checked]:inset-ring-action has-data-[state=checked]:bg-soft has-data-[state=checked]:text-on-soft has-data-disabled:cursor-not-allowed has-data-disabled:border-dashed has-data-disabled:border-line-strong has-data-disabled:bg-sunken has-data-disabled:text-muted';

/** Pastille : filtre ou choix court. `data-state=checked` quand elle est choisie. */
export const CHIP = cn(
  'stroke-sun inline-flex min-h-touch items-center justify-center gap-near bg-soft px-inner py-tight text-center text-label font-bold text-on-soft transition-colors duration-fast hov:bg-soft-hover press:bg-soft-press data-[state=checked]:bg-accent data-[state=checked]:text-on-accent',
  RING,
);

/** Liste ouverte sous un champ. */
export const FLOATING = 'z-floating overflow-y-auto rounded-lg border-frame border-line-strong bg-page p-near text-ink';

/** Ligne d'une liste ouverte ; `data-highlighted` suit la souris et les flèches du clavier. */
export const OPTION_ROW = 'flex min-h-control cursor-pointer items-center gap-item rounded-md px-item py-near text-body outline-none data-highlighted:bg-soft data-highlighted:text-on-soft data-[state=checked]:font-bold';
