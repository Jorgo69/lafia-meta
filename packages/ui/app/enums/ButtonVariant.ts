/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Rôle d'un bouton. Un seul bouton Primary par écran ; Emergency est réservé au SOS et aux abus.
 */

export const ButtonVariant = {
  Primary: 'primary',
  Accent: 'accent',
  Secondary: 'secondary',
  Ghost: 'ghost',
  Delete: 'delete',
  Emergency: 'emergency',
  /** Posé sur l'en-tête bleu. */
  Brand: 'brand',
} as const;

export type ButtonVariant = (typeof ButtonVariant)[keyof typeof ButtonVariant];
