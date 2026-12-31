/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:00
 * @ Description: Efface tout ce que Lafia retient dans le téléphone : langue, commune, réseau, affichage, fiches gardées.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

import { SITE_FALLBACK } from '#shared/utils/site-fallback';
import { THEME_STORAGE_KEY, ThemeMode } from '@lafia/ui/app/enums/ThemeMode';

export function useForget(): () => void {
  const language = useLanguage();
  const commune = useCommune();
  const network = useNetwork();
  const { setMode } = useTheme();
  const { clear } = useKeptGuides();

  return () => {
    clear();
    commune.value = null;
    network.value = null;
    language.value = SITE_FALLBACK.language;
    setMode(ThemeMode.System);
    try {
      window.localStorage.removeItem(THEME_STORAGE_KEY);
      window.localStorage.removeItem(HELPER_KEY);
    } catch {
      // Stockage interdit : il n'y avait rien à effacer
    }
  };
}
