/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 18:20
 * @ Description: Dit au CSS dans quel sens l'écran change (data-move), juste avant le mouvement.
 */

export default defineNuxtPlugin(() => {
  const router = useRouter();
  const { take } = useMenuTap();
  /** Rang de la page dans l'historique, tenu par le routeur. */
  const position = (): number => Number((window.history.state as { position?: number } | null)?.position ?? 0);
  let current = position();

  router.beforeEach((to, from) => {
    // Bouton du navigateur : l'historique a déjà bougé. Lien : il ne bouge qu'après, l'écart vaut 0
    document.documentElement.dataset.move = pageMove(from.path, to.path, position() - current, take());
  });
  router.afterEach(() => { current = position(); });
});
