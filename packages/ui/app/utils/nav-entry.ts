/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:00
 * @ Description: Entrée du menu principal, et choix de celle qui correspond à la page affichée. Les entrées viennent de l'admin.
 */

import type { IconName } from '../tokens/icons.generated';

export interface NavEntry {
  /** Page (« /citoyen »). */
  to: string;
  label: string;
  icon: IconName;
}

/**
 * Entrée à allumer : la plus précise qui contient la page (« /citoyen/police » allume « /citoyen »).
 * L'accueil ne s'allume que sur lui-même, sinon il s'allumerait partout.
 * @returns l'adresse de l'entrée, ou vide
 */
export function activeEntry(path: string, entries: readonly NavEntry[]): string {
  const clean = path.replace(/(.)\/+$/, '$1');
  const matches = entries.map((entry) => entry.to).filter((to) => clean === to || (to !== '/' && clean.startsWith(`${to}/`)));

  return matches.sort((one, other) => other.length - one.length)[0] ?? '';
}
