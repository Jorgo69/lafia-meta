/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Demande avant de quitter un écran où quelque chose n'est pas enregistré.
 */

import type { RouteLocationNormalized } from 'vue-router';

/** @param dirty - des changements attendent */
export function useLeaveGuard(dirty: Readonly<Ref<boolean>>) {
  const asking = ref(false);
  let target: RouteLocationNormalized | undefined;
  let leaving = false;

  onBeforeRouteLeave((to) => {
    if (!dirty.value || leaving) return true;
    target = to;
    asking.value = true;

    return false;
  });

  /** Part quand même : les changements sont perdus. */
  async function leave(): Promise<void> {
    leaving = true;
    if (target) await navigateTo(target.fullPath);
  }

  return { asking, leave };
}
