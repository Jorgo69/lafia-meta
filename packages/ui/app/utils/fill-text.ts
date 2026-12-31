/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 13:10
 * @ Description: Remplit un texte traduit : « Rien pour {query} ».
 */

/** Remplace chaque {nom} par sa valeur ; un nom inconnu reste visible, pour que l'oubli se voie. */
export function fillText(text: string, values: Readonly<Record<string, string | number>>): string {
  return text.replace(/\{(\w+)\}/g, (hole, name: string) => String(values[name] ?? hole));
}
