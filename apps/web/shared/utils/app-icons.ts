/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Icônes de l'application : tailles servies, connues du manifeste et des pages.
 */

export interface AppIcon { name: string; size: number; full: boolean }

/** `full` : fond jusqu'aux bords, pour les téléphones qui découpent l'icône. */
export const APP_ICONS: readonly AppIcon[] = [
  { name: 'icone-192', size: 192, full: false },
  { name: 'icone-512', size: 512, full: false },
  { name: 'icone-pleine-192', size: 192, full: true },
  { name: 'icone-pleine-512', size: 512, full: true },
  { name: 'icone-apple', size: 180, full: true },
  { name: 'icone-onglet', size: 48, full: false },
];

export const iconPath = (name: string): string => `/icones/${name}.png`;

/** Image de partage : la taille attendue par WhatsApp, Facebook et Telegram. */
export const SHARE_SIZE = { width: 1200, height: 630 } as const;
