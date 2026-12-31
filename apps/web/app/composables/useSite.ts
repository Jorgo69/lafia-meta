/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:30
 * @ Description: Réglages communs des écrans. Sans réponse de l'API, ceux embarqués dans le site prennent le relais.
 */

import { SITE_FALLBACK } from '#shared/utils/site-fallback';
import type { Site } from '#shared/types/content';

export async function useSite(): Promise<ComputedRef<Site>> {
  const { data } = await useContent('site');

  return computed(() => data.value ?? SITE_FALLBACK);
}
