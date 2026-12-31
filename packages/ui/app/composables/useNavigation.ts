/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:00
 * @ Description: Menu principal : entrée allumée, et retour en haut quand on touche la page où l'on est déjà.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 18:20 (écrans, lot C)
 */

import { activeEntry, type NavEntry } from '../utils/nav-entry';

/** @param entries - entrées du menu, dans l'ordre */
export function useNavigation(entries: () => readonly NavEntry[]) {
  const route = useRoute();
  const { mark } = useMenuTap();
  const active = computed(() => activeEntry(route.path, entries()));

  /** Déjà sur cette page : on remonte en haut, comme dans les applications du téléphone. */
  function onTap(entry: NavEntry): void {
    if (route.path !== entry.to) {
      mark();

      return;
    }
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
  }

  return { active, onTap };
}
