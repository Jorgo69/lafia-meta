/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Dessin de tous les boutons de Lafia, à un seul endroit : le modifier ici change chaque bouton de l'application.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
 */

import { cva } from 'class-variance-authority';
import { ActionStatus } from '../enums/ActionStatus';
import { ButtonSize } from '../enums/ButtonSize';
import { ButtonVariant } from '../enums/ButtonVariant';
import { cn } from './cn';

/** Forme commune : le texte passe à la ligne et le bouton grandit, rien n'est jamais coupé. */
const shape = cva(
  'inline-flex select-none items-center justify-center text-center font-bold no-underline transition-[background-color,transform] duration-fast ease-out outline-focus foc:outline-halo foc:outline-offset-halo foc:outline-solid',
  {
    variants: {
      size: {
        [ButtonSize.Small]: 'min-h-touch rounded-md px-item py-near text-label',
        [ButtonSize.Medium]: 'min-h-control rounded-lg px-inner py-near text-body',
        [ButtonSize.Large]: 'min-h-tall rounded-lg px-stack py-near text-section',
      },
      withLabel: { true: 'gap-near', false: '' },
      block: { true: 'w-full', false: '' },
    },
  },
);

/** Carré d'un bouton icône, selon la taille. */
const SQUARE: Record<ButtonSize, string> = {
  [ButtonSize.Small]: 'size-touch min-h-0 rounded-md p-0',
  [ButtonSize.Medium]: 'size-square min-h-0 rounded-md p-0',
  [ButtonSize.Large]: 'size-tall min-h-0 rounded-lg p-0',
};

const FILL: Record<ButtonVariant, string> = {
  [ButtonVariant.Primary]: 'stroke-sun bg-action text-on-action hov:bg-action-hover press:bg-action-press',
  [ButtonVariant.Accent]: 'stroke-sun bg-accent text-on-accent hov:bg-accent-hover press:bg-accent-press',
  [ButtonVariant.Secondary]: 'stroke-sun bg-soft text-on-soft hov:bg-soft-hover press:bg-soft-press',
  [ButtonVariant.Ghost]: 'bg-transparent text-link hov:bg-soft-hover press:bg-soft-press',
  [ButtonVariant.Delete]: 'stroke-sun bg-delete text-on-delete hov:bg-delete-hover press:bg-delete-press',
  [ButtonVariant.Emergency]: 'stroke-sun bg-emergency text-on-emergency hov:bg-emergency-hover press:bg-emergency-press',
  [ButtonVariant.Brand]: 'bg-brand-soft text-on-brand-soft outline-focus-brand hov:bg-brand-soft-hover press:bg-brand-soft-press',
};

/** Désactivé : pointillés et texte lisible, jamais une simple transparence. */
const DISABLED = 'cursor-not-allowed border-frame border-dashed border-line-strong bg-sunken text-muted';
const DISABLED_ON_BRAND = 'cursor-not-allowed border-frame border-dashed border-on-brand bg-transparent text-on-brand outline-focus-brand';

export interface ButtonLook {
  variant: ButtonVariant;
  size: ButtonSize;
  status: ActionStatus;
  disabled: boolean;
  block: boolean;
  /** Bouton carré, sans texte visible. */
  iconOnly: boolean;
}

/**
 * Classes d'un bouton selon son rôle et son étape.
 * @param look - rôle, taille, étape, désactivé, pleine largeur, icône seule
 */
export function buttonClass(look: ButtonLook): string {
  const base = cn(shape({ size: look.size, withLabel: !look.iconOnly, block: look.block }), look.iconOnly && SQUARE[look.size]);

  if (look.disabled) {
    return cn(base, look.variant === ButtonVariant.Brand ? DISABLED_ON_BRAND : DISABLED);
  }

  if (look.status === ActionStatus.Done && look.variant !== ButtonVariant.Brand) {
    return cn(base, 'stroke-sun bg-done text-on-done');
  }

  // En attente, le bouton garde sa couleur mais ne réagit plus à l'appui
  return cn(base, FILL[look.variant], look.status === ActionStatus.Pending ? 'cursor-progress' : 'press:scale-press');
}
