/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Terrain d'essai de la couche : lance /design-system seul, sans le site ni l'admin.
 */

export default defineNuxtConfig({
  extends: ['..'],
  devServer: { port: 3200 },
  // Le bouton flottant des outils couvrirait le bas de l'écran mobile
  devtools: { enabled: false },
  routeRules: { '/': { redirect: '/design-system' } },
  compatibilityDate: '2026-12-31',
});
