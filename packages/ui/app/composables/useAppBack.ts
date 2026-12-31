/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:00
 * @ Description: Flèche de retour : l'écran d'avant dans Lafia, sinon la page parente. Jamais une sortie du site.
 */

/** Rend la fonction de retour. */
export function useAppBack(): (parent: string) => void {
  const router = useRouter();

  return (parent) => {
    // Le routeur note la page d'avant ; vide quand on arrive par un lien partagé
    if (window.history.state?.back) router.back();
    else void router.replace(parent);
  };
}
