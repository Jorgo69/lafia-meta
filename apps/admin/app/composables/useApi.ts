/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Seule porte vers l'API : protège les envois, renvoie à la connexion quand la session est finie, traduit chaque refus.
 */

import type { FetchError } from 'ofetch';

export interface ApiOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: Record<string, unknown>;
  query?: Record<string, string>;
}

const BASE = '/api/v1/admin';
/** Laravel : jeton de protection périmé. */
const TOKEN_EXPIRED = 419;

/** Jeton posé par Laravel dans un cookie lisible ; le renvoyer prouve que la demande vient bien d'ici. */
function token(): string {
  return decodeURIComponent(/(?:^|; )XSRF-TOKEN=([^;]*)/.exec(document.cookie)?.[1] ?? '');
}

/**
 * @param path - adresse après /admin (« entries »)
 * @returns la réponse de l'API
 * @throws ApiRefusal, prêt à être montré
 */
export async function callApi<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const prepare = () => $fetch(`${BASE}/session/prepare`);
  // Le type de la réponse vient du contrat ; Nuxt ne connaît pas les adresses de Laravel
  const send = () => $fetch<unknown>(`${BASE}/${path}`, { ...options, retry: 0, headers: { accept: 'application/json', 'x-xsrf-token': token() } }) as Promise<T>;
  try {
    if (options.method && options.method !== 'GET' && token() === '') await prepare();

    return await send().catch(async (error: FetchError) => {
      if (error.statusCode !== TOKEN_EXPIRED) throw error;
      await prepare();

      return send();
    });
  } catch (error) {
    const { statusCode = 0, data } = error as FetchError<{ message?: string }>;
    if (statusCode === 401) useSession().expire();
    throw readRefusal(statusCode, data);
  }
}
