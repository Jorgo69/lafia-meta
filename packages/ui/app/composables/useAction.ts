/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Déroulé d'une action lancée par un bouton : attente, réussite affichée un instant, échec qui propose de réessayer. Un second appui pendant l'attente ne fait rien.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
 */

import { ActionStatus } from '../enums/ActionStatus';
import { DONE_DURATION_MS } from '../tokens/behavior';

/**
 * Suit une action asynchrone.
 * @param action - fonction à lancer ; une promesse rejetée est un échec
 * @param onFail - reçoit l'erreur, pour la journaliser ou adapter le message
 * @returns status (étape en cours) et run (lance l'action)
 */
export function useAction(action: () => unknown, onFail: (error: unknown) => void = () => {}) {
  const status = ref<ActionStatus>(ActionStatus.Idle);
  let timer: ReturnType<typeof setTimeout> | undefined;

  /** Lance l'action, sauf si elle est déjà en cours ou vient de réussir. */
  async function run(): Promise<void> {
    if (status.value === ActionStatus.Pending || status.value === ActionStatus.Done) {
      return;
    }

    status.value = ActionStatus.Pending;

    try {
      await action();
      status.value = ActionStatus.Done;
      timer = setTimeout(() => { status.value = ActionStatus.Idle; }, DONE_DURATION_MS);
    } catch (error) {
      status.value = ActionStatus.Failed;
      onFail(error);
    }
  }

  // Le bouton peut disparaître avant la fin du délai
  onScopeDispose(() => clearTimeout(timer));

  return { status: readonly(status), run };
}
