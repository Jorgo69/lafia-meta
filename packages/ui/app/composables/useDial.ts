/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:55
 * @ Description: Appeler un numéro : un appui appelle au téléphone, et copie sur un ordinateur, qui n'appelle pas.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 20:10 (écrans, lot D)
 */

import { ActionStatus } from '../enums/ActionStatus';
import type { IconName } from '../tokens/icons.generated';

/** L'iPhone refuse de composer un code (« *880# ») depuis une page : là, on copie. */
const refusesCodes = (): boolean => /iPhone|iPad|iPod/.test(navigator.userAgent);

/** @param number - numéro ou code USSD à composer ; les espaces d'affichage sont retirés de l'appel */
export function useDial(number: () => string) {
  const texts = useUiTexts();
  const dialled = computed(() => number().replace(/\s/g, ''));
  const isCode = computed(() => /[*#]/.test(dialled.value));
  // Appel par défaut ; un appareil à souris est reconnu après le montage, jamais pendant l'hydratation
  const copies = ref(false);
  onMounted(() => { copies.value = window.matchMedia('(hover: hover) and (pointer: fine)').matches || (isCode.value && refusesCodes()); });
  const { status, run } = useAction(() => navigator.clipboard.writeText(dialled.value));

  /** Résultat de la copie ; vide le reste du temps. */
  const outcome = computed(() => {
    if (status.value === ActionStatus.Done) return isCode.value ? texts.value.codeCopied : texts.value.numberCopied;

    return status.value === ActionStatus.Failed ? texts.value.copyFailed : '';
  });
  const verb = computed(() => {
    if (isCode.value) return copies.value ? texts.value.copyCode : texts.value.dialCode;

    return copies.value ? texts.value.copyNumber : texts.value.call;
  });
  const icon = computed<IconName>(() => {
    if (status.value === ActionStatus.Done) return 'check';

    return copies.value ? 'copy' : 'phone';
  });
  /** Balise et attributs : un vrai lien d'appel, ou un bouton qui copie. */
  const tag = computed(() => (copies.value ? 'button' : 'a'));
  const bind = computed(() => (copies.value ? { type: 'button' as const, onClick: () => void run() } : { href: `tel:${dialled.value.replaceAll('#', '%23')}` }));

  return { tag, bind, outcome, verb, icon };
}
