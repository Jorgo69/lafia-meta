/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 13:10
 * @ Description: Recherche tolérante : sans accents, tons, majuscules ni lettres propres au fon et au yoruba (« ɖ » se trouve en tapant « d »). Repris de MetArt, étendu aux langues du Bénin.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 17:30 (écrans, lot A)
 */

import type { ChoiceOption } from './choice-option';

/** Lettres sans équivalent décomposable : un clavier français ne les a pas. */
const LOCAL_LETTERS: Readonly<Record<string, string>> = { ɖ: 'd', ɛ: 'e', ɔ: 'o', ŋ: 'n', ɣ: 'g', œ: 'oe', æ: 'ae' };

/** Texte ramené à sa forme de recherche ; tirets, apostrophes et espaces deviennent un espace. */
export function toSearchText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[ɖɛɔŋɣœæ]/g, (letter) => LOCAL_LETTERS[letter] ?? letter)
    .replace(/[\s\-'’]+/g, ' ')
    .trim();
}

/** Vrai si chaque mot cherché se trouve dans le texte, dans n'importe quel ordre. */
export function matchesSearch(text: string, query: string): boolean {
  const haystack = toSearchText(text);

  return toSearchText(query).split(' ').every((word) => haystack.includes(word));
}

/**
 * Choix qui répondent à la recherche ; ceux dont le nom répond passent avant ceux trouvés par une précision ou un autre mot.
 * Une recherche vide ne propose rien.
 */
export function filterOptions<T extends ChoiceOption>(options: readonly T[], query: string): T[] {
  if (toSearchText(query) === '') return [];
  const found = options.filter((option) => matchesSearch(`${option.label} ${option.hint ?? ''} ${option.keywords ?? ''}`, query));
  const byName = (option: T): boolean => matchesSearch(option.label, query);

  return [...found.filter(byName), ...found.filter((option) => !byName(option))];
}
