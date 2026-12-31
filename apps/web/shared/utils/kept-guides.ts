/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:00
 * @ Description: Fiches gardées : lire et écrire la liste, sans jamais planter sur un contenu abîmé.
 */

/** Nom de la liste dans la mémoire du téléphone. */
export const KEPT_GUIDES_KEY = 'lafia.fiches';

/** @returns les adresses gardées ; une liste illisible ou modifiée à la main vaut une liste vide */
export function readKept(raw: string | null): string[] {
  try {
    const list: unknown = JSON.parse(raw ?? '[]');

    return Array.isArray(list) ? list.filter((item): item is string => typeof item === 'string' && item.startsWith('/citoyen/')) : [];
  } catch {
    return [];
  }
}

/** Ajoute en tête ou retire une fiche ; la dernière gardée s'affiche en premier. */
export function toggleKept(list: readonly string[], path: string, keep: boolean): string[] {
  const others = list.filter((item) => item !== path);

  return keep ? [path, ...others] : others;
}
