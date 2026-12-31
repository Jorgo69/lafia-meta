/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 16:30
 * @ Description: Date écrite en toutes lettres (« 31 décembre 2026 »).
 */

/**
 * Jour lisible, ou vide si la date est absente ou fausse.
 * @param day - « 2026-12-31 »
 * @param locale - écriture des dates, choisie avec la langue
 */
export function formatDay(day: string, locale: string): string {
  const date = new Date(day);
  if (day === '' || Number.isNaN(date.getTime())) return '';

  // UTC, sinon le jour changerait selon le fuseau du serveur
  return date.toLocaleDateString(locale, { dateStyle: 'long', timeZone: 'UTC' });
}
