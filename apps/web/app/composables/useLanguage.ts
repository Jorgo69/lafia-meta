/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:30
 * @ Description: Langue choisie, gardée un an sur l'appareil. Lue par le serveur : la page arrive déjà dans la bonne langue.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 21:00 (écrans, lot E)
 */

import { SITE_FALLBACK } from '#shared/utils/site-fallback';

/** Un an, en secondes. */
const KEPT_FOR = 60 * 60 * 24 * 365;

export function useLanguage(): Ref<string> {
  return useCookie('lafia-langue', { default: () => SITE_FALLBACK.language, maxAge: KEPT_FOR, sameSite: 'lax', path: '/' });
}
