/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 18:20
 * @ Description: Ce qu'un écran montre selon son contenu : attente, erreur avec nouvel essai, ou page introuvable.
 */

import type { NuxtError } from '#app';

interface Source {
  data: Ref<unknown>;
  error: Ref<NuxtError<unknown> | undefined>;
  refresh: () => Promise<void>;
}

/** @param source - ce que rend useContent */
export function useContentState({ data, error, refresh }: Source) {
  const online = useOnline();
  const waiting = computed(() => !data.value && !error.value);
  const failure = computed(() => (data.value || !error.value ? null : errorKind(error.value.statusCode, online.value)));

  // Contenu qui n'existe pas : la vraie page « introuvable », avec son code 404
  watch(error, (value) => { if (value?.statusCode === 404) showError({ statusCode: 404 }); }, { immediate: true });

  /** Nouvel essai ; un nouvel échec remonte au bouton, qui le dit. */
  async function retry(): Promise<void> {
    await refresh();
    if (error.value) throw error.value;
  }

  return { waiting, failure, retry };
}
