/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Met en route le mode hors ligne une fois la page affichée, et dit de quel jour date le contenu gardé.
 */

/** Programme écrit à la construction par modules/pwa.ts. */
const WORKER = '/sw.js';

export default defineNuxtPlugin((app) => {
  if (import.meta.dev || !('serviceWorker' in navigator)) return;
  const language = useLanguage();
  const savedOn = useSavedOn();
  const { apiBase } = useRuntimeConfig().public;

  /** Lit la date du contenu gardé ; sans copie, rien n'est annoncé. */
  async function readDate(): Promise<void> {
    const list = await caches.match(`${apiBase}/offline?language=${encodeURIComponent(language.value)}`);
    savedOn.value = list ? (await list.json() as { savedOn: string }).savedOn : '';
  }

  /** Demande la mise à jour du contenu dans la langue lue, sauf si la personne économise ses données. */
  async function ask(): Promise<void> {
    if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
    (await navigator.serviceWorker.ready).active?.postMessage({ base: apiBase, language: language.value });
  }

  let started = false;
  app.hook('app:suspense:resolve', () => {
    if (started) return;
    started = true;
    // Un refus du navigateur (navigation privée) laisse le site marcher comme avant
    void navigator.serviceWorker.register(WORKER).then(readDate).then(ask).catch(() => {});
  });
  navigator.serviceWorker.addEventListener('message', () => { void readDate(); });
  watch(language, () => { void ask().catch(() => {}); });
  // Application rouverte depuis l'arrière-plan : le contenu a pu changer entre-temps
  document.addEventListener('visibilitychange', () => { if (!document.hidden) void ask().catch(() => {}); });
});
