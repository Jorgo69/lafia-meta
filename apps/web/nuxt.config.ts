/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:30
 * @ Description: Site public de Lafia, bâti sur @lafia/ui. Les pages de travail de la couche (catalogues, essai) en sont retirées.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 19:36 (lot F)
 */

import { COLOR_TOKENS } from '@lafia/ui/app/tokens/color-tokens';
import { dropWorkPages } from '@lafia/ui/scripts/drop-work-pages';
import { iconPath } from './shared/utils/app-icons';

export default defineNuxtConfig({
  extends: ['@lafia/ui'],
  devServer: { port: 3300 },
  devtools: { enabled: false },
  // Contenu déjà lu gardé en mémoire : revenir sur un écran est immédiat
  experimental: { purgeCachedData: false },
  hooks: { 'pages:extend': dropWorkPages },
  app: {
    head: {
      titleTemplate: '%s · Lafia',
      link: [
        { rel: 'manifest', href: '/manifest.webmanifest' },
        { rel: 'icon', type: 'image/png', href: iconPath('icone-onglet') },
        { rel: 'apple-touch-icon', href: iconPath('icone-apple') },
      ],
      // Barre d'état du téléphone, de la couleur de l'en-tête
      meta: [
        { name: 'theme-color', content: COLOR_TOKENS.find((token) => token.name === 'brand')?.light ?? '' },
        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' },
      ],
    },
  },

  routeRules: {
    // Page vide gardée par le téléphone : l'application y démarre toute seule, à n'importe quelle adresse
    '/hors-ligne': { ssr: false },
    // Toujours redemandé : c'est lui qui annonce une nouvelle version
    '/sw.js': { headers: { 'cache-control': 'no-cache' } },
  },

  runtimeConfig: {
    // Adresse de l'API Laravel (NUXT_API_ORIGIN) ; vide : le site vit sur sa copie embarquée
    apiOrigin: '',
    public: { designSystem: false, apiBase: '/api/v1' },
  },

  compatibilityDate: '2026-12-31',
});
