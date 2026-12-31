/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 14:44
 * @ Description: Dessin de tout ce qui montre un contenu (carte, badge, encadré, tissu), à un seul endroit.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 16:30 (lot 5 : retours et fenêtres)
 */

import { BadgeTone } from '../enums/BadgeTone';
import { MessageTone } from '../enums/MessageTone';
import { NoteKind } from '../enums/NoteKind';
import { Tint } from '../enums/Tint';

/** Fond et texte d'un tissu. */
export const TINT: Record<Tint, string> = {
  [Tint.Indigo]: 'bg-tint-indigo text-on-tint',
  [Tint.Yellow]: 'bg-tint-yellow text-on-tint',
  [Tint.Green]: 'bg-tint-green text-on-tint',
  [Tint.Red]: 'bg-tint-red text-on-tint',
  [Tint.Violet]: 'bg-tint-violet text-on-tint',
};

export const BADGE: Record<BadgeTone, string> = {
  [BadgeTone.Neutral]: 'bg-sunken text-muted',
  [BadgeTone.Success]: 'bg-success text-on-success',
  [BadgeTone.Warning]: 'bg-warning text-on-warning',
  [BadgeTone.Danger]: 'bg-danger text-on-danger',
  [BadgeTone.Info]: 'bg-info text-on-info',
};

export const NOTE: Record<NoteKind, string> = {
  [NoteKind.Law]: 'border-on-info bg-info text-on-info',
  [NoteKind.Tip]: 'border-on-success bg-success text-on-success',
  [NoteKind.Warning]: 'border-on-warning bg-warning text-on-warning',
  [NoteKind.Danger]: 'border-on-danger bg-danger text-on-danger',
};

export const MESSAGE: Record<MessageTone, string> = {
  [MessageTone.Success]: 'bg-success text-on-success',
  [MessageTone.Info]: 'bg-info text-on-info',
  [MessageTone.Warning]: 'bg-warning text-on-warning',
  [MessageTone.Danger]: 'bg-danger text-on-danger',
};

/** Voile posé sur l'écran derrière une fenêtre. */
export const VEIL = 'fixed inset-0 z-overlay bg-nav/veil data-[state=closed]:animate-vanish data-[state=open]:animate-appear';

/** Fenêtre : monte du bas au téléphone, au centre au-delà. Tirée au doigt, elle revient en douceur. */
export const WINDOW = 'fixed inset-x-0 bottom-0 z-overlay flex max-h-sheet flex-col rounded-t-xl bg-page text-ink outline-none transition-[translate] duration-base ease-out data-dragging:transition-none data-[state=closed]:animate-vanish data-[state=open]:animate-rise tablet:inset-0 tablet:m-auto tablet:h-fit tablet:max-w-text tablet:rounded-xl';

/** Contour d'une carte, d'une liste, d'une partie qui se déplie. */
export const SURFACE = 'stroke-surface rounded-lg bg-page text-ink';

/**
 * Carte ou ligne qui mène quelque part : toute la surface se touche, grâce au lien étiré (`cover-link`).
 * Un bouton posé dessus garde son propre appui.
 */
export const COVERED = 'relative transition-colors duration-fast outline-focus hov:bg-soft hov:text-on-soft press-link:bg-soft-press foc-link:outline-halo foc-link:outline-solid';
