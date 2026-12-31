/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Applique au site ce que l'admin règle : textes, couleurs, nom dans l'onglet. À appeler une fois, dans le cadre du site.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

import { colorStyles } from '#shared/utils/color-styles';
import type { Site } from '#shared/types/content';

/** @param site - réglages du site, qui changent avec la langue */
export function useSiteLook(site: Readonly<Ref<Site>>): void {
  const webTexts = useWebTexts();
  const uiTexts = useUiTexts();

  const served = computed(() => site.value.languages.find((item) => item.value === site.value.language));

  /** Dates dans la langue lue, si elle est complète : un mois anglais dans une phrase française choquerait. Chiffres d'ici, partout. */
  function dates(): { dateLocale?: string } {
    const isOriginal = site.value.language === site.value.languages[0]?.value;

    return !isOriginal && served.value?.progress === 100 ? { dateLocale: `${site.value.language}-u-nu-latn` } : {};
  }

  // Tout de suite : les écrans sont dessinés juste après le cadre, avec ces textes
  watch(() => site.value.texts, (texts) => {
    webTexts.value = { ...FRENCH_WEB_TEXTS, ...texts.site };
    uiTexts.value = { ...FRENCH_UI_TEXTS, ...texts.components, ...dates() };
  }, { immediate: true });

  const brand = computed(() => site.value.colors.find((color) => color.name === 'brand'));
  useHead({
    // Lu par la voix du téléphone et par le dessin : l'arabe retourne tout l'écran
    htmlAttrs: { lang: () => site.value.language, dir: () => (served.value?.rightToLeft ? 'rtl' : 'ltr') },
    titleTemplate: (title) => (title && title !== site.value.name ? `${title} · ${site.value.name}` : site.value.name),
    style: () => (site.value.colors.length > 0 ? [{ key: 'lafia-couleurs', innerHTML: colorStyles(site.value.colors) }] : []),
    meta: () => (brand.value ? [{ name: 'theme-color', content: brand.value.light }] : []),
  });
}
