/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Choix de la personne (Automatique, Clair, Sombre, Plein soleil) et thème réellement appliqué.
 */

export const ThemeMode = {
  System: 'system',
  Light: 'light',
  Dark: 'dark',
  Sun: 'sun',
} as const;

export type ThemeMode = (typeof ThemeMode)[keyof typeof ThemeMode];

/** Thème posé sur la page : jamais « automatique ». */
export type AppliedTheme = Exclude<ThemeMode, 'system'>;

/** Clé où le choix est gardé sur l'appareil ; lue aussi par le script de tête. */
export const THEME_STORAGE_KEY = 'lafia.theme';

/** Vrai si la valeur est un choix connu (le stockage peut contenir n'importe quoi). */
export function isThemeMode(value: unknown): value is ThemeMode {
  return Object.values(ThemeMode).includes(value as ThemeMode);
}
