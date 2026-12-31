/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 13:10
 * @ Description: Réécrit ce qui vient d'être saisi (chiffres seulement, numéro par paires) sans déplacer le curseur. Vaut pour la frappe, le collage, la dictée et le remplissage automatique.
 */

/**
 * Applique une mise en forme au champ et replace le curseur après les mêmes caractères utiles.
 * @param input - champ qui vient de changer
 * @param format - mise en forme de la valeur entière
 * @param useful - caractère qui compte pour le curseur (un chiffre), pas une espace ajoutée
 * @returns la valeur mise en forme
 */
export function rewriteInput(input: HTMLInputElement, format: (text: string) => string, useful: RegExp): string {
  const next = format(input.value);
  if (next === input.value) return next;

  const caret = input.selectionStart ?? input.value.length;
  const atEnd = caret === input.value.length;
  const before = [...input.value.slice(0, caret)].filter((char) => useful.test(char)).length;
  input.value = next;

  let position = 0;
  for (let seen = 0; position < next.length && seen < before; position++) {
    if (useful.test(next[position] ?? '')) seen++;
  }
  const target = atEnd ? next.length : position;
  input.setSelectionRange(target, target);

  return next;
}
