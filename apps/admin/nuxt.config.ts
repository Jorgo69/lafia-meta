/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Admin de Lafia, bâtie sur @lafia/ui. Tout se dessine dans le navigateur : rien ici n'a à être trouvé par un moteur de recherche.
 */

import { dropWorkPages } from '@lafia/ui/scripts/drop-work-pages';

export default defineNuxtConfig({
  extends: ['@lafia/ui'],
  ssr: false,
  devServer: { port: 3400 },
  devtools: { enabled: false },
  hooks: { 'pages:extend': dropWorkPages },
  app: { head: { titleTemplate: '%s · Admin Lafia', meta: [{ name: 'robots', content: 'noindex, nofollow' }] } },

  routeRules: {
    // Personne ne peut encadrer l'admin dans une autre page pour y faire cliquer à notre insu
    '/**': { headers: { 'x-frame-options': 'DENY', 'x-content-type-options': 'nosniff', 'referrer-policy': 'same-origin', 'x-robots-tag': 'noindex, nofollow' } },
  },

  runtimeConfig: {
    // Adresse de l'API Laravel, vue du serveur (NUXT_API_ORIGIN)
    apiOrigin: 'http://localhost:8010',
    // Adresse du site, pour « Voir sur le site » (NUXT_PUBLIC_SITE_URL)
    public: { designSystem: false, siteUrl: 'http://localhost:3300' },
  },

  compatibilityDate: '2026-12-31',
});
