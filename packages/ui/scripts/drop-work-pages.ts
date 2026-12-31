/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Retire les pages de travail de la couche (catalogues, essai) du site et de l'admin : elles ne partent jamais en ligne.
 */

import type { NuxtPage } from 'nuxt/schema';

export function dropWorkPages(pages: NuxtPage[]): void {
  pages.splice(0, pages.length, ...pages.filter((page) => !page.file?.includes('packages/ui/')));
}
