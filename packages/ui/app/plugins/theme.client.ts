/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Relit le thème choisi une fois la page montée, suit la préférence du téléphone et pose data-theme.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 17:00 (lot 6 : navigation)
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 21:00 (écrans, lot E)
 */

import { isThemeMode, THEME_STORAGE_KEY } from '../enums/ThemeMode';

export default defineNuxtPlugin(() => {
  const { applied, setMode, systemDark } = useTheme();

  // Une fois la page entière prise en main : plus tôt, l'interrupteur garderait le choix écrit par le serveur
  onNuxtReady(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    systemDark.value = query.matches;
    query.addEventListener('change', (event) => { systemDark.value = event.matches; });

    let stored: string | null = null;

    try {
      stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      // Stockage refusé : on reste sur « automatique »
    }

    if (isThemeMode(stored)) {
      setMode(stored);
    }

    // Thème changé dans un autre onglet : celui-ci suit
    window.addEventListener('storage', (event) => { if (event.key === THEME_STORAGE_KEY && isThemeMode(event.newValue)) setMode(event.newValue); });

    // Posé seulement maintenant : avant, il remplacerait le thème déjà mis par le script de tête
    watch(applied, (theme) => { document.documentElement.setAttribute('data-theme', theme); }, { immediate: true });
  });
});
