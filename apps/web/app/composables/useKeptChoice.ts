/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 20:10
 * @ Description: Choix retenu dans le téléphone (commune, réseau) : on ne le redemande pas à la visite suivante.
 */

/** Un an, en secondes. */
const KEPT_FOR = 60 * 60 * 24 * 365;

/** Un cookie plutôt que la mémoire du navigateur : la page arrive déjà avec le bon choix. */
const useKept = (name: string) => useCookie<string | null>(name, { default: () => null, maxAge: KEPT_FOR, sameSite: 'lax', path: '/' });

/** Commune, partagée par les pompiers et les pharmacies. */
export const useCommune = () => useKept('lafia-commune');

/** Réseau du téléphone, pour les codes USSD. */
export const useNetwork = () => useKept('lafia-network');
