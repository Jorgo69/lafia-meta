/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Coupe un titre en lignes pour l'image de partage : un dessin ne sait pas aller à la ligne.
 */

/** Largeur moyenne d'une lettre grasse, en part de sa taille : assez juste pour couper les lignes. */
const LETTER = 0.56;
const MAX_LINES = 4;

/** @returns les lignes, sans mot coupé ; trop long, le titre finit par « … » */
export function wrapTitle(title: string, width: number, size: number): string[] {
  const room = Math.floor(width / (size * LETTER));
  const lines: string[] = [];
  for (const word of title.split(/\s+/)) {
    const last = lines.at(-1);
    if (last !== undefined && `${last} ${word}`.length <= room) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }

  return lines.length <= MAX_LINES ? lines : [...lines.slice(0, MAX_LINES - 1), `${lines[MAX_LINES - 1]}…`];
}
