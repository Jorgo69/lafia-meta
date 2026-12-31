/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Seule adresse du contenu : tout vient de l'API Laravel, ou de la copie de secours. Les écrans n'en savent rien.
 */

import { SAVED_HEADER } from '../../../shared/utils/saved-header';

/** Une adresse de contenu a une ou deux parties simples (« guides/louer ») ; le reste ne part pas vers l'API. */
const PATH = /^[a-z0-9-]+(\/[a-z0-9-]+)?$/;
const LANGUAGE = /^[a-z-]{2,12}$/;

export default defineEventHandler(async (event) => {
  const path = getRouterParam(event, 'path') ?? '';
  const asked = String(getQuery(event).language ?? '');
  if (!PATH.test(path)) throw createError({ statusCode: 404 });
  const { body, saved } = await openContent(useRuntimeConfig(event).apiOrigin, path, LANGUAGE.test(asked) ? asked : '');
  setHeaders(event, { 'content-type': 'application/json', 'cache-control': 'no-cache', ...(saved ? { [SAVED_HEADER]: '1' } : {}) });

  return body;
});
