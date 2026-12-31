/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 14:44
 * @ Description: Nature d'une adresse. Les adresses viennent de l'admin : tout ce qui n'est pas reconnu (javascript:, data:) est refusé.
 */

export type LinkKind = 'external' | 'device' | 'internal' | 'unsafe';

/**
 * Range une adresse.
 * @param to - page du site, site externe, `tel:` ou `mailto:`
 * @returns 'unsafe' pour toute adresse douteuse, à afficher en simple texte
 */
export function linkKind(to: string): LinkKind {
  if (/^https?:\/\//i.test(to)) return 'external';
  if (/^(tel|mailto):/i.test(to)) return 'device';
  // « //site » mènerait ailleurs en ayant l'air d'une page du site
  if (/^\/(?![/\\])/.test(to) || to.startsWith('#')) return 'internal';

  return 'unsafe';
}
