/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 18:20
 * @ Description: Retient qu'on vient de toucher le menu : l'écran change alors sans glisser de côté.
 */

// Vit dans le navigateur seulement : posé par un appui, lu aussitôt par la navigation qu'il lance
let tapped = false;

export function useMenuTap(): { mark: () => void; take: () => boolean } {
  return {
    mark: () => { tapped = true; },
    take: () => {
      const was = tapped;
      tapped = false;

      return was;
    },
  };
}
