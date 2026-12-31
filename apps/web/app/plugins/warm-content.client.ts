/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 18:20
 * @ Description: Prépare les écrans du menu quand le téléphone ne fait rien : ils s'ouvrent ensuite sans attente.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 20:10 (écrans, lot D)
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 21:00 (écrans, lot E)
 */

/** Contenus des écrans les plus proches ; quelques kilo-octets en tout. */
const NEXT = ['home', 'search', 'citizen', 'ussd', 'more'] as const;

export default defineNuxtPlugin((app) => {
  const language = useLanguage();
  const { apiBase } = useRuntimeConfig().public;

  app.hook('app:suspense:resolve', () => {
    // Économie de données demandée : on ne prend rien d'avance
    if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const later = window.requestIdleCallback ?? ((run: () => void) => window.setTimeout(run, 200));
    later(() => {
      for (const name of NEXT) {
        const key = contentKey(name, language.value);
        if (app.payload.data[key]) continue;
        // Un échec ici est sans suite : l'écran redemandera
        void $fetch(`/${name}`, { baseURL: apiBase, query: { language: language.value } }).then((data) => { app.payload.data[key] ??= data; }).catch(() => {});
      }
    });
  });
});
