/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 16:30
 * @ Description: Le bouton Retour du téléphone ferme la fenêtre ouverte au lieu de quitter la page. Repris de MetArt.
 */

const STATE_KEY = 'lafiaWindow';
let nextToken = 1;

/**
 * Lie une fenêtre à l'historique : ouverte, elle y ajoute une entrée ; Retour la retire et ferme.
 * Fenêtres empilées : la dernière ouverte se ferme en premier.
 * @param open - fenêtre ouverte ou non
 */
export function useBackClose(open: Ref<boolean>): void {
  if (import.meta.server) return;

  // L'heure évite de confondre avec une entrée laissée avant un rechargement
  const token = `${Date.now()}-${nextToken++}`;
  const router = useRouter();
  let pushed = false;
  let openings = 0;
  const onTop = (): boolean => (window.history.state as Record<string, unknown> | null)?.[STATE_KEY] === token;

  // Un lien suivi depuis la fenêtre prend la place de son entrée : Retour ramène à la page d'avant, pas à une étape vide
  const removeGuard = router.beforeEach((to, from) => {
    if (!pushed || !onTop() || to.fullPath === from.fullPath) return true;
    pushed = false;

    return { path: to.path, query: to.query, hash: to.hash, replace: true };
  });

  // La fenêtre ne reste jamais posée sur la page suivante
  const removeAfter = router.afterEach((to, from, failure) => {
    if (!failure && open.value && to.path !== from.path) open.value = false;
  });

  /** Retour du téléphone : notre entrée n'est plus là, la fenêtre se ferme. */
  function onPopState(): void {
    if (!pushed || onTop()) return;
    pushed = false;
    open.value = false;
  }

  watch(open, (isOpen) => {
    if (isOpen && !pushed) {
      window.history.pushState({ ...(window.history.state as object | null), [STATE_KEY]: token }, '');
      pushed = true;
      openings++;
      window.addEventListener('popstate', onPopState);

      return;
    }
    if (isOpen) return;

    window.removeEventListener('popstate', onPopState);
    const closed = openings;
    // Fermée autrement : on retire notre entrée, mais après la navigation que le même geste a pu lancer
    setTimeout(() => {
      if (closed !== openings) return;
      if (pushed && onTop()) window.history.back();
      pushed = false;
    }, 0);
  }, { immediate: true });

  onScopeDispose(() => {
    window.removeEventListener('popstate', onPopState);
    removeGuard();
    removeAfter();
    // Écran retiré, fenêtre encore ouverte : pas d'étape vide dans l'historique
    if (pushed && onTop()) window.history.back();
  });
}
