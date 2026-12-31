/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Installer Lafia sur le téléphone : ce que le navigateur permet, et la demande elle-même.
 */

/** Proposition gardée par le navigateur (Chrome, Edge, Samsung). */
export interface InstallOffer extends Event {
  prompt: () => Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

/** `ready` : un bouton suffit ; `apple` : à la main ; `none` : ce navigateur ne sait pas faire. */
export type InstallState = 'none' | 'ready' | 'apple' | 'installed';

/** Proposition du navigateur : un objet du navigateur, jamais envoyé par le serveur. */
const offer = shallowRef<InstallOffer | null>(null);

/** État brut, rempli par plugins/install.client.ts. */
export function useInstallState() {
  return { state: useState<InstallState>('lafia-install', () => 'none'), offer };
}

export function useInstall() {
  const { state } = useInstallState();
  // Le serveur ne sait rien du téléphone : le bouton n'apparaît qu'une fois la page montée
  const mounted = ref(false);
  onMounted(() => { mounted.value = true; });

  /** Ouvre la fenêtre du navigateur ; elle ne sert qu'une fois. */
  async function install(): Promise<void> {
    const result = await offer.value?.prompt();
    offer.value = null;
    if (result) state.value = result.outcome === 'accepted' ? 'installed' : 'none';
  }

  return { state: computed<InstallState>(() => (mounted.value ? state.value : 'none')), install };
}
