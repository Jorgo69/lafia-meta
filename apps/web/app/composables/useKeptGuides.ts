/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:00
 * @ Description: Fiches gardées par la personne. La liste vit dans le téléphone seulement : le serveur ne la voit jamais.
 */

import { KEPT_GUIDES_KEY, readKept, toggleKept } from '#shared/utils/kept-guides';

export function useKeptGuides() {
  const paths = useState<string[]>('lafia-kept-guides', () => []);
  /** Faux tant que la mémoire du téléphone n'a pas été lue. */
  const ready = useState<boolean>('lafia-kept-ready', () => false);

  /** Relit la mémoire du téléphone. */
  function load(): void {
    try {
      paths.value = readKept(window.localStorage.getItem(KEPT_GUIDES_KEY));
    } catch {
      // Stockage interdit par le navigateur : la liste vaut pour la visite
    }
    ready.value = true;
  }

  /** Remplace la liste, à l'écran et dans le téléphone. */
  function save(next: string[]): void {
    paths.value = next;
    try {
      if (next.length === 0) window.localStorage.removeItem(KEPT_GUIDES_KEY);
      else window.localStorage.setItem(KEPT_GUIDES_KEY, JSON.stringify(next));
    } catch {
      // Stockage interdit ou plein : la liste vaut pour la visite
    }
  }

  // Après le montage : le serveur ne connaît pas la liste, les deux affichages doivent d'abord être les mêmes
  onMounted(load);
  // Une fiche gardée dans un autre onglet apparaît ici aussi
  const follow = (event: StorageEvent): void => { if (event.key === KEPT_GUIDES_KEY || event.key === null) load(); };
  onMounted(() => window.addEventListener('storage', follow));
  onBeforeUnmount(() => window.removeEventListener('storage', follow));

  return {
    paths: readonly(paths),
    ready: readonly(ready),
    keep: (path: string, on: boolean) => save(toggleKept(paths.value, path, on)),
    clear: () => save([]),
  };
}
