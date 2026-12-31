/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Jour du contenu gardé dans le téléphone, montré par le bandeau hors ligne ; vide : rien de gardé.
 */

export function useSavedOn(): Ref<string> {
  return useState<string>('lafia-saved-on', () => '');
}
