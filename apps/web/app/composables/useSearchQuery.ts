/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:30
 * @ Description: Mot cherché, gardé d'un écran à l'autre. Jamais dans l'adresse : l'historique d'un téléphone partagé ne doit pas trahir quelqu'un.
 */

export function useSearchQuery(): Ref<string> {
  return useState('lafia-recherche', () => '');
}
