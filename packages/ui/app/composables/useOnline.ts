/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 16:30
 * @ Description: Dit si le téléphone a une connexion. Suivi par plugins/online.client.ts, après le montage.
 */

/**
 * Connexion du téléphone, partagée par toute l'application.
 * « En ligne » veut seulement dire qu'un réseau existe : il peut être trop faible, une demande peut donc encore échouer.
 */
export function useOnline(): Ref<boolean> {
  return useState<boolean>('lafia-online', () => true);
}
