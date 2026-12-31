/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Personne connectée et ce que son rôle permet. L'API contrôle toujours de son côté : ici, on évite seulement de montrer ce qui serait refusé.
 */

import type { Permission, TeamUser } from '#shared/types/admin';

export function useSession() {
  /** undefined : pas encore demandé ; null : personne. */
  const user = useState<TeamUser | null | undefined>('session', () => undefined);

  /** Relit la session du navigateur. */
  async function load(): Promise<void> {
    user.value = await callApi<TeamUser>('session').catch((error: ApiRefusal) => {
      if (error.status !== 401) throw error;

      return null;
    });
  }

  /** @throws ApiRefusal si l'adresse ou le mot de passe est faux */
  async function login(email: string, password: string): Promise<void> {
    user.value = await callApi<TeamUser>('session', { method: 'POST', body: { email, password } });
  }

  async function logout(): Promise<void> {
    await callApi('session', { method: 'DELETE' });
    // Rechargée en entier : plus rien de cette personne ne reste en mémoire
    window.location.assign('/connexion');
  }

  /** Session finie pendant le travail : on revient ici après la connexion. */
  function expire(): void {
    const route = useRouter().currentRoute.value;
    user.value = null;
    if (route.path !== '/connexion') void navigateTo({ path: '/connexion', query: { suite: route.fullPath } });
  }

  const can = (permission: Permission): boolean => user.value?.role.permissions.includes(permission) ?? false;

  return { user, can, load, login, logout, expire };
}
