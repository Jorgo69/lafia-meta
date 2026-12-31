/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 18:20
 * @ Description: Sens d'un changement d'écran : on avance, on revient, ou on change de rubrique.
 */

export type PageMove = 'forward' | 'back' | 'switch';

/** Nombre d'étages d'une adresse (« /citoyen/travail » : 2). */
const depth = (path: string): number => path.split('/').filter(Boolean).length;

/**
 * @param from - adresse quittée
 * @param to - adresse demandée
 * @param step - boutons du navigateur : écart dans l'historique ; 0 pour un lien
 * @param menu - lien touché dans le menu
 */
export function pageMove(from: string, to: string, step: number, menu: boolean): PageMove {
  if (step !== 0) return step < 0 ? 'back' : 'forward';
  if (menu) return 'switch';

  // Remonter vers un écran parent se vit comme un retour, même par un lien
  return from.startsWith(to === '/' ? to : `${to}/`) && depth(to) < depth(from) ? 'back' : 'forward';
}
