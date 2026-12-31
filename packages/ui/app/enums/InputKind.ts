/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 13:10
 * @ Description: Nature d'un champ d'une ligne : règle le clavier du téléphone, le remplissage automatique et le contrôle.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 17:10 (lot 7 : admin)
 */

export const InputKind = {
  Text: 'text',
  Email: 'email',
  Url: 'url',
  Password: 'password',
  /** Calendrier du navigateur ; valeur en AAAA-MM-JJ. */
  Date: 'date',
  /** Seuls les chiffres entrent. */
  Digits: 'digits',
} as const;

export type InputKind = (typeof InputKind)[keyof typeof InputKind];
