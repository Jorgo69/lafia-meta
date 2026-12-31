/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 13:10
 * @ Description: Contrôle d'un champ d'une ligne : ce qui manque ou ne va pas, sans texte affiché (le composant choisit la traduction).
 */

import { InputKind } from '../enums/InputKind';

export type FieldIssue = 'required' | 'email' | 'url';

/** Forme simple « nom@domaine.ext » ; l'API garde le dernier mot. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Vrai pour une adresse web en http ou https, jamais `javascript:`. */
function isWebAddress(value: string): boolean {
  try {
    return /^https?:$/.test(new URL(value).protocol);
  } catch {
    return false;
  }
}

/**
 * Premier problème du champ, ou null.
 * @param value - texte saisi
 * @param kind - nature du champ
 * @param required - vide interdit
 */
export function fieldIssue(value: string, kind: InputKind, required: boolean): FieldIssue | null {
  const text = value.trim();
  if (text === '') return required ? 'required' : null;
  if (kind === InputKind.Email && !EMAIL.test(text)) return 'email';
  if (kind === InputKind.Url && !isWebAddress(text)) return 'url';

  return null;
}
