/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 16:30
 * @ Description: Panneau tiré vers le bas par sa poignée : il suit le doigt, puis se ferme ou revient.
 */

import { SWIPE_START_PX } from '../tokens/behavior';
import { swipeCloses } from '../utils/swipe';

/**
 * Gestes à poser sur l'en-tête du panneau.
 * @param close - appelée quand le geste va assez loin
 */
export function useSwipeClose(close: () => void) {
  let panel: HTMLElement | null = null;
  let startY = 0;
  let startedAt = 0;
  let distance = 0;
  let dragging = false;

  /** Début du geste. La poignée est cachée sur grand écran : là, rien ne se tire. */
  function onPointerdown(event: PointerEvent): void {
    const header = event.currentTarget as HTMLElement;
    const handle = header.querySelector<HTMLElement>('[data-handle]');
    if (event.button !== 0 || !event.isPrimary || !handle?.getClientRects().length) return;

    panel = header.closest<HTMLElement>('[role=dialog]');
    startY = event.clientY;
    startedAt = event.timeStamp;
    distance = 0;
    dragging = false;
  }

  /** Le panneau suit le doigt, vers le bas seulement. */
  function onPointermove(event: PointerEvent): void {
    if (!panel) return;
    distance = Math.max(0, event.clientY - startY);

    // Un appui qui tremble sur « Fermer » reste un appui
    if (!dragging && distance < SWIPE_START_PX) return;
    if (!dragging) {
      dragging = true;
      (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
      panel.dataset.dragging = '';
    }
    panel.style.translate = `0 ${distance}px`;
  }

  /** Fin du geste : ferme, ou remet en place. */
  function finish(event: PointerEvent, cancelled: boolean): void {
    if (!panel) return;
    const closes = dragging && !cancelled && swipeCloses(distance, event.timeStamp - startedAt, panel.offsetHeight);
    delete panel.dataset.dragging;
    // En fermant, il s'efface là où le doigt l'a laissé
    if (!closes) panel.style.translate = '';
    panel = null;
    if (closes) close();
  }

  return {
    onPointerdown,
    onPointermove,
    onPointerup: (event: PointerEvent) => finish(event, false),
    onPointercancel: (event: PointerEvent) => finish(event, true),
  };
}
