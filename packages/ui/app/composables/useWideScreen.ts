/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 13:10
 * @ Description: Grand écran : une liste s'ouvre sous le champ plutôt qu'en panneau. Lu après le montage, jamais pendant l'hydratation.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
 */

/** Vrai sur grand écran ; suit la rotation et le redimensionnement. */
export function useWideScreen(): Readonly<Ref<boolean>> {
  const wide = ref(false);
  let query: MediaQueryList | undefined;
  const update = (): void => { wide.value = query?.matches ?? false; };

  onMounted(() => {
    // Le seuil est lu dans measures.css : une seule valeur pour le dessin et le code
    const desktop = getComputedStyle(document.documentElement).getPropertyValue('--breakpoint-desktop').trim();
    query = window.matchMedia(`(min-width: ${desktop})`);
    update();
    query.addEventListener('change', update);
  });
  onBeforeUnmount(() => query?.removeEventListener('change', update));

  return readonly(wide);
}
