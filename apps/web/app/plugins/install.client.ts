/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Retient la proposition d'installation du navigateur : elle arrive très tôt, avant que la page qui la montre soit ouverte.
 */

import type { InstallOffer } from '../composables/useInstall';

export default defineNuxtPlugin(() => {
  const { state, offer } = useInstallState();
  const apple = navigator as { standalone?: boolean };

  // Déjà ouverte comme une application : rien à proposer
  if (window.matchMedia('(display-mode: standalone)').matches || apple.standalone) {
    state.value = 'installed';

    return;
  }
  // iPhone et iPad : pas de proposition du navigateur, il faut passer par son bouton Partager
  if ('standalone' in navigator && navigator.maxTouchPoints > 0) state.value = 'apple';

  window.addEventListener('beforeinstallprompt', (event) => {
    // Sans cela, Chrome montre sa propre barre par-dessus le menu
    event.preventDefault();
    offer.value = event as InstallOffer;
    state.value = 'ready';
  });
  window.addEventListener('appinstalled', () => { state.value = 'installed'; });
});
