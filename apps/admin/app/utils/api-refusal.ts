/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Refus de l'API : une phrase à montrer, et les champs en cause.
 */

export class ApiRefusal extends Error {
  /**
   * @param message - phrase pour la personne
   * @param status - code HTTP ; 0 : aucune réponse
   * @param errors - problème par champ (« blocks.0.title »)
   */
  constructor(message: string, readonly status: number, readonly errors: Readonly<Record<string, string>> = {}) {
    super(message);
  }
}

/** Forme brute d'un refus de Laravel. */
interface Body { message?: string; errors?: Record<string, string | string[]> }

/** Les règles du métier disent déjà quoi faire ; le reste a une phrase à nous. */
export function readRefusal(status: number, body: Body | undefined): ApiRefusal {
  const errors = Object.fromEntries(Object.entries(body?.errors ?? {}).map(([field, issue]) => [field, [issue].flat()[0] ?? '']));
  if (status === 422 && Object.keys(errors).length > 0) return new ApiRefusal(SCREEN.api.fields, status, errors);
  if (status === 422 || status === 403) return new ApiRefusal(body?.message || SCREEN.api.forbidden, status);
  if (status === 404) return new ApiRefusal(SCREEN.api.missing, status);
  if (status === 429) return new ApiRefusal(SCREEN.api.tooMany, status);

  return new ApiRefusal(status === 0 ? SCREEN.api.offline : SCREEN.api.broken, status);
}
