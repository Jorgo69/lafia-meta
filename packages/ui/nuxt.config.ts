/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Couche Nuxt @lafia/ui, étendue par le site et l'admin : jetons, police, thème posé avant l'affichage, composants La*, page /design-system.
 */

import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import { THEME_SCRIPT } from './app/utils/theme-script';

const here = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));

export default defineNuxtConfig({
  css: [here('./app/assets/css/main.css')],
  vite: { plugins: [tailwindcss()] },
  telemetry: false,
  // Écrans qui glissent au lieu de sauter (motion.css)
  experimental: { viewTransition: true },

  // Hôte toujours écrit : laissé vide, Nuxt 4.6.4 s'arrête au démarrage (défaut vu sur MetArt)
  devServer: { host: process.env.NUXT_HOST || process.env.HOST || 'localhost' },

  app: {
    head: {
      // Le site remplacera la langue selon le choix de la personne
      htmlAttrs: { lang: 'fr-BJ' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }],
      script: [{ key: 'lafia-theme', innerHTML: THEME_SCRIPT, tagPosition: 'head' }],
    },
  },

  runtimeConfig: {
    // Page /design-system : à couper en production avec NUXT_PUBLIC_DESIGN_SYSTEM=false
    public: { designSystem: true },
  },

  typescript: {
    strict: true,
    tsConfig: {
      compilerOptions: {
        noUncheckedIndexedAccess: true,
        exactOptionalPropertyTypes: true,
        noImplicitOverride: true,
        allowImportingTsExtensions: true,
      },
    },
  },

  compatibilityDate: '2026-12-31',
});
