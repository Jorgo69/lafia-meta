/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Le français reste-t-il sous une traduction pas encore relue ? Oui, tant que la personne ne le cache pas.
 */

export function useFrenchShown(): Ref<boolean> {
  return useState('lafia-french-shown', () => true);
}
