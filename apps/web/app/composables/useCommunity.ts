/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Envoie l'aide d'une personne : traduction, avis, erreur signalée. Le téléphone tire un numéro au hasard, pour ne pas compter deux fois.
 */

import type { FetchError } from 'ofetch';

/** Où le téléphone range son numéro au hasard. */
export const HELPER_KEY = 'lafia.aide';

/** Vieux téléphone sans randomUUID : même forme, tirée de getRandomValues. */
function randomId(): string {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x40;
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80;
  const hex = [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('');

  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join('-');
}

/** Numéro de ce téléphone, créé à la première aide seulement. */
function phone(): string {
  try {
    const kept = window.localStorage.getItem(HELPER_KEY) ?? randomId();
    window.localStorage.setItem(HELPER_KEY, kept);

    return kept;
  } catch {
    // Stockage interdit : le numéro vaut pour cet envoi
    return randomId();
  }
}

export function useCommunity() {
  const { apiBase } = useRuntimeConfig().public;
  const texts = useWebTexts();
  /** Pourquoi le dernier envoi a échoué, prêt à être lu. */
  const failure = ref('');

  /** Envoie, et relance l'erreur pour que le bouton la montre. */
  async function send(path: string, body: Record<string, unknown>): Promise<void> {
    failure.value = '';
    try {
      await $fetch(`${apiBase}/community/${path}`, { method: 'POST', body: { ...body, phone: phone() }, headers: { accept: 'application/json' }, retry: 0 });
    } catch (error) {
      const { statusCode, data } = error as FetchError<{ message?: string }>;
      // Une règle de Laravel dit déjà quoi faire
      failure.value = (statusCode === 422 && data?.message) || (statusCode === 429 ? texts.value.helpTooMany : texts.value.helpFailed);
      throw error;
    }
  }

  return { failure: readonly(failure), send };
}
