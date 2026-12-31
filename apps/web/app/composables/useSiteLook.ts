/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Applique au site ce que l'admin règle : textes, couleurs, nom dans l'onglet. À appeler une fois, dans le cadre du site.
 */

import { colorStyles } from '#shared/utils/color-styles';
import type { Site } from '#shared/types/content';

/** @param site - réglages du site, qui changent avec la langue */
export function useSiteLook(site: Readonly<Ref<Site>>): void {
  const webTexts = useWebTexts();
  const uiTexts = useUiTexts();

  // Tout de suite : les écrans sont dessinés juste après le cadre, avec ces textes
  watch(() => site.value.texts, (texts) => {
    webTexts.value = { ...FRENCH_WEB_TEXTS, ...texts.site };
    uiTexts.value = { ...FRENCH_UI_TEXTS, ...texts.components };
  }, { immediate: true });

  const brand = computed(() => site.value.colors.find((color) => color.name === 'brand'));
  useHead({
    titleTemplate: (title) => (title && title !== site.value.name ? `${title} · ${site.value.name}` : site.value.name),
    style: () => (site.value.colors.length > 0 ? [{ key: 'lafia-couleurs', innerHTML: colorStyles(site.value.colors) }] : []),
    meta: () => (brand.value ? [{ name: 'theme-color', content: brand.value.light }] : []),
  });
}
