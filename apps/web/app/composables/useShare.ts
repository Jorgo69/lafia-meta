/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 18:20
 * @ Description: Partager l'écran : le menu du téléphone s'il existe, sinon le lien est copié.
 */

export function useShare(): (title: string) => Promise<void> {
  const { success, error } = useToast();
  const texts = useWebTexts();
  const url = useRequestURL();
  const route = useRoute();

  return async (title) => {
    const link = `${url.origin}${route.path}`;
    try {
      if (navigator.share) {
        await navigator.share({ title, url: link });

        return;
      }
      await navigator.clipboard.writeText(link);
      success(texts.value.linkCopied);
    } catch (reason) {
      // Menu refermé sans choisir : ce n'est pas une panne
      if (!(reason instanceof DOMException && reason.name === 'AbortError')) error(texts.value.linkNotCopied);
    }
  };
}
