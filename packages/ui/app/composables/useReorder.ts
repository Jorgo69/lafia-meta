/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:10
 * @ Description: Déplace un élément d'une liste en le tirant par sa poignée, à la souris ou au doigt. Le clavier passe par les boutons Monter et Descendre.
 */

import { DRAG_EDGE_PX, DRAG_SCROLL_PX } from '../tokens/behavior';

/**
 * @param list - liste dont chaque enfant direct est un élément
 * @param move - change un élément de place
 * @returns dragging (place de l'élément tiré, -1 sinon) et start (à poser sur la poignée)
 */
export function useReorder(list: Readonly<Ref<HTMLElement | null>>, move: (from: number, to: number) => void) {
  const dragging = ref(-1);

  /** L'élément prend la place d'un voisin dès que le doigt en passe le milieu. */
  function onMove(event: PointerEvent): void {
    const items = [...(list.value?.children ?? [])];
    const middles = items.map((item) => { const box = item.getBoundingClientRect(); return box.top + box.height / 2; });
    const from = dragging.value;
    let to = from;
    while (to > 0 && event.clientY < (middles[to - 1] ?? 0)) to--;
    while (to < items.length - 1 && event.clientY > (middles[to + 1] ?? Infinity)) to++;
    if (to !== from) {
      move(from, to);
      dragging.value = to;
    }

    // Près du bord, la page défile : on peut aller plus loin que l'écran
    if (event.clientY < DRAG_EDGE_PX) window.scrollBy(0, -DRAG_SCROLL_PX);
    else if (event.clientY > window.innerHeight - DRAG_EDGE_PX) window.scrollBy(0, DRAG_SCROLL_PX);
  }

  /** Fin du geste, ou écran retiré. */
  function stop(): void {
    dragging.value = -1;
    // Écoute posée sur la fenêtre : l'élément tiré change de place dans la page, il perdrait la capture
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', stop);
    window.removeEventListener('pointercancel', stop);
  }

  /** Début du geste, sur la poignée de l'élément `index`. */
  function start(index: number, event: PointerEvent): void {
    if (event.button !== 0 || !event.isPrimary) return;
    event.preventDefault();
    dragging.value = index;
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
  }

  onBeforeUnmount(stop);

  return { dragging: readonly(dragging), start };
}
