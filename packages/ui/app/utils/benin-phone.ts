/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 13:10
 * @ Description: Numéro de téléphone béninois : 10 chiffres commençant par 01 depuis fin 2024. Un ancien numéro à 8 chiffres est complété tout seul.
 */

export const BENIN_DIAL_CODE = '+229';
const NEW_LENGTH = 10;
const OLD_LENGTH = 8;
const NEW_PREFIX = '01';

/** Chiffres du numéro, sans l'indicatif (+229 ou 00229) s'il a été collé avec. */
export function localDigits(text: string): string {
  const digits = text.replace(/\D/g, '');
  const international = /^\s*(\+|00)/.test(text);
  const local = international ? digits.replace(/^(00)?229/, '') : digits;

  return local.slice(0, NEW_LENGTH);
}

/** Affichage par paires : « 01 97 12 34 56 ». */
export function formatBeninPhone(text: string): string {
  return localDigits(text).replace(/(\d{2})(?=\d)/g, '$1 ');
}

/** Ancien numéro à 8 chiffres ; aucun ne commençait par 0, donc « 01 97 12 34 » reste un numéro incomplet. */
export function isOldBeninPhone(text: string): boolean {
  const digits = localDigits(text);

  return digits.length === OLD_LENGTH && !digits.startsWith('0');
}

/** Numéro complet au format international (« +2290197123456 »), ou vide s'il n'est pas valide. */
export function toBeninE164(text: string): string {
  const digits = isOldBeninPhone(text) ? NEW_PREFIX + localDigits(text) : localDigits(text);

  return digits.length === NEW_LENGTH && digits.startsWith(NEW_PREFIX) ? BENIN_DIAL_CODE + digits : '';
}
