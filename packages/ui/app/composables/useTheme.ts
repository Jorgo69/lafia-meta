/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Thème de l'interface. Le choix gardé sur l'appareil est relu après le montage (plugins/theme.client.ts), jamais pendant l'hydratation.
 */

import { type AppliedTheme, THEME_STORAGE_KEY, ThemeMode } from '../enums/ThemeMode';

/** Thème appliqué pour un choix donné et la préférence du téléphone. */
export function resolveTheme(mode: ThemeMode, systemPrefersDark: boolean): AppliedTheme {
  if (mode !== ThemeMode.System) {
    return mode;
  }

  return systemPrefersDark ? ThemeMode.Dark : ThemeMode.Light;
}

/**
 * Choix et thème appliqué, partagés par toute l'application.
 * @returns mode (choix), applied (thème actif), setMode (change et garde le choix)
 */
export function useTheme() {
  const mode = useState<ThemeMode>('lafia-theme-mode', () => ThemeMode.System);
  const systemDark = useState<boolean>('lafia-theme-system-dark', () => false);
  const applied = computed(() => resolveTheme(mode.value, systemDark.value));

  /** Change le choix et le garde sur l'appareil. */
  function setMode(next: ThemeMode): void {
    mode.value = next;

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Navigation privée ou stockage plein : le choix vaut pour la visite seulement
    }
  }

  return { mode: readonly(mode), systemDark, applied, setMode };
}
