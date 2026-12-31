/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:10
 * @ Description: Change un élément de place dans une liste, sans toucher à la liste reçue.
 */

/** Liste où l'élément `from` est à la place `to` ; inchangée si l'une des deux places n'existe pas. */
export function moveItem<T>(items: readonly T[], from: number, to: number): T[] {
  const next = [...items];
  if (from < 0 || to < 0 || from >= next.length || to >= next.length) return next;
  next.splice(to, 0, ...next.splice(from, 1));

  return next;
}
