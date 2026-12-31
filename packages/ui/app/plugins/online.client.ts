/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 16:30
 * @ Description: Suit la connexion du téléphone et la partage à toute l'application.
 */

export default defineNuxtPlugin((nuxtApp) => {
  const online = useOnline();
  const update = (): void => { online.value = navigator.onLine; };

  // Après le montage : le serveur suppose une connexion, l'hydratation doit voir la même chose
  nuxtApp.hook('app:mounted', () => {
    update();
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
  });
});
