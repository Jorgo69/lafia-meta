/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Charge une donnée de l'API pour un écran : attente, échec, nouvel essai. Toujours relue à l'ouverture : quelqu'un d'autre a pu la changer.
 */

import type { ApiOptions } from './useApi';

/**
 * @param path - adresse après /admin ; change avec l'écran si c'est une fonction
 * @param query - filtres
 */
export function useResource<T>(path: MaybeRefOrGetter<string>, query: MaybeRefOrGetter<NonNullable<ApiOptions['query']>> = {}) {
  const key = computed(() => `${toValue(path)}?${new URLSearchParams(toValue(query)).toString()}`);
  const { data, error, refresh } = useAsyncData(key, () => callApi<T>(toValue(path), { query: toValue(query) }), { lazy: true, deep: false, getCachedData: () => undefined });
  const online = useOnline();
  const failure = computed(() => (data.value || !error.value ? null : errorKind((error.value.cause as ApiRefusal | undefined)?.status ?? error.value.statusCode, online.value)));

  /** Nouvel essai ; un nouvel échec remonte au bouton, qui le dit. */
  async function retry(): Promise<void> {
    await refresh();
    if (error.value) throw error.value;
  }

  return { data: data as Ref<T | undefined>, waiting: computed(() => !data.value && !error.value), failure, retry, refresh };
}
