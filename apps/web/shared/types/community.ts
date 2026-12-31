/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Aide des visiteurs : ce que le site demande et envoie.
 */

/** Traduction proposée par quelqu'un, qui attend des avis. */
export interface OpenProposal {
  id: string;
  text: string;
  /** Combien de personnes la trouvent juste. */
  confirmations: number;
}

/** Texte que la personne peut traduire ou confirmer. */
export interface TextToHelp {
  entryId: string;
  path: string;
  /** Où se trouve ce texte (« Accueil, Grand titre »). */
  label: string;
  source: string;
  /** Traduction montrée en ce moment ; vide : le français. */
  current: string;
  proposals: OpenProposal[];
}

export interface TextsToHelp {
  /** Textes qui attendent encore dans cette langue. */
  total: number;
  /** Quelques-uns, les plus utiles d'abord. */
  texts: TextToHelp[];
}

export type CorrectionReason = 'wrongNumber' | 'closed' | 'mistake' | 'translation' | 'other';
