/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Garde de l'admin : sans session, la connexion ; sans le droit demandé par la page, l'accueil.
 */

import type { Permission } from '#shared/types/admin';

declare module '#app' {
  interface PageMeta {
    /** Droit nécessaire pour ouvrir la page. */
    allow?: Permission;
  }
}

export default defineNuxtRouteMiddleware(async (to) => {
  if (to.path === '/connexion') return;
  const { user, can, load } = useSession();
  if (user.value === undefined) await load();
  if (!user.value) return navigateTo({ path: '/connexion', query: to.path === '/' ? {} : { suite: to.fullPath } });
  if (to.meta.allow && !can(to.meta.allow)) return navigateTo('/');
});
