/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 18:20
 * @ Description: Seule porte d'entrée du contenu : adresse, langue, mémoire et erreur se règlent ici, pas dans les écrans.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 20:10 (écrans, lot D)
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 21:00 (écrans, lot E)
 */

import type { AsyncData, NuxtError } from '#app';
import type { CitizenContent, Guide, HomeContent, MoreContent, PageContent, PharmaciesContent, SearchEntry, Site, TipsContent, TopicContent, UssdContent } from '#shared/types/content';

/** Chaque contenu et ce qu'il rend. */
export interface Contents {
  site: Site;
  home: HomeContent;
  search: SearchEntry[];
  citizen: CitizenContent;
  topic: TopicContent;
  guide: Guide;
  ussd: UssdContent;
  pharmacies: PharmaciesContent;
  tips: TipsContent;
  more: MoreContent;
  page: PageContent;
}

/** Repère d'un contenu en mémoire : un par adresse et par langue. */
export const contentKey = (path: string, language: string): string => `content-${path}-${language}`;

/**
 * Charge un contenu. Le serveur l'attend ; le navigateur affiche l'écran tout de suite et le remplit à l'arrivée.
 * @param name - nature du contenu
 * @param path - adresse, quand il y en a plusieurs de cette nature (« guides/louer »)
 */
export function useContent<K extends keyof Contents>(name: K, path: string = name) {
  const language = useLanguage();
  const { apiBase } = useRuntimeConfig().public;

  // Type écrit en clair : Nuxt ne sait pas le déduire quand la nature du contenu est un paramètre
  return useAsyncData(
    computed(() => contentKey(path, language.value)),
    () => $fetch<unknown>(`/${path}`, { baseURL: apiBase, query: { language: language.value } }),
    {
      lazy: true,
      // Déjà lu : pas de nouvel aller-retour, sauf si on demande « Réessayer »
      getCachedData: (key, app, context) => (context.cause === 'refresh:manual' ? undefined : app.payload.data[key]),
    },
  ) as AsyncData<Contents[K] | undefined, NuxtError<unknown> | undefined>;
}
