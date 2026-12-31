/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Fait marcher Lafia sans internet. Garde le programme et TOUT le contenu, le même pour tout le monde : la mémoire du téléphone ne dit donc pas quelle fiche a été lue. Un seul fichier, sans import : le navigateur le lit tel quel, une fois les types retirés.
 */

/** Remplacés à la construction par modules/pwa.ts : version du programme et fichiers à garder. */
declare const __VERSION__: string;
declare const __FILES__: string[];

/** Ce que rend `offline` : le jour du contenu, sa version, et toutes ses adresses. */
interface OfflineList { version: string; savedOn: string; paths: string[] }

const worker = self as unknown as ServiceWorkerGlobalScope;

const PROGRAM = `lafia-programme-${__VERSION__}`;
/** Le contenu survit à une nouvelle version du programme. */
const CONTENT = 'lafia-contenu';
/** Page vide qui démarre l'application à n'importe quelle adresse. */
const SHELL = '/hors-ligne';
const LIST = 'offline';
/** Même nom que shared/utils/saved-header.ts, recopié : ce fichier n'importe rien. */
const SAVED = 'x-lafia-secours';
/** Au-delà, la connexion est traitée comme absente : mieux vaut lire ce qu'on a. */
const PATIENCE_MS = 2500;
/** Contenu contrôlé depuis moins longtemps : servi tout de suite, sans rien demander. */
const FRESH_MS = 30 * 60 * 1000;

/** Dernier contrôle réussi, par langue. Perdu quand le navigateur endort ce programme : on recontrôle, sans plus. */
const checkedAt = new Map<string, number>();
/** Mises à jour en cours, pour ne pas en lancer deux. */
const running = new Map<string, Promise<void>>();

/** Demande au réseau, en renonçant au bout du délai. */
async function quick(request: Request): Promise<Response> {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), PATIENCE_MS);
  try {
    return await fetch(request, { signal: stop.signal });
  } finally {
    clearTimeout(timer);
  }
}

/** Prend le programme : page vide, écrans, police. */
async function keepProgram(): Promise<void> {
  const cache = await caches.open(PROGRAM);
  // `reload` : jamais une vieille copie du navigateur
  await cache.addAll([SHELL, ...__FILES__].map((path) => new Request(path, { cache: 'reload' })));
}

/** Retire les programmes des versions précédentes. */
async function dropOldPrograms(): Promise<void> {
  const names = await caches.keys();
  await Promise.all(names.filter((name) => name.startsWith('lafia-programme-') && name !== PROGRAM).map((name) => caches.delete(name)));
}

/** Même écriture pour demander et pour retrouver un contenu. */
const address = (base: string, path: string, language: string): string => `${base}/${path}?language=${encodeURIComponent(language)}`;

/**
 * Met tout le contenu d'une langue à jour, seulement s'il a changé.
 * Rien n'est remplacé avant que tout soit arrivé : une coupure au milieu ne mélange pas deux versions.
 */
async function refreshContent(base: string, language: string): Promise<void> {
  const cache = await caches.open(CONTENT);
  const listAddress = address(base, LIST, language);
  const answer = await fetch(listAddress, { cache: 'no-store' });
  if (!answer.ok) return;
  const next = await answer.clone().json() as OfflineList;
  const found = await cache.match(listAddress);
  const before = found ? await found.json() as OfflineList : null;
  if (before?.version !== next.version) {
    const pages = await Promise.all(next.paths.map(async (path) => {
      const key = address(base, path, language);
      const page = await fetch(key, { cache: 'no-store' });
      // Copie de secours : plus ancienne que la liste. La garder ferait croire que tout est à jour, numéros compris
      if (!page.ok || page.headers.has(SAVED)) throw new Error(`${path} : ${page.status}`);

      return [key, page] as const;
    }));
    await Promise.all(pages.map(([key, page]) => cache.put(key, page)));
    // Une page retirée du site ne doit pas rester dans le téléphone
    const kept = new Set(next.paths.map((path) => new URL(address(base, path, language), worker.location.origin).href));
    const known = await cache.keys();
    await Promise.all(known.filter((request) => new URL(request.url).searchParams.get('language') === language && !kept.has(request.url)).map((request) => cache.delete(request)));
  }
  await cache.put(listAddress, answer);
  checkedAt.set(language, Date.now());
}

/** Une seule mise à jour à la fois par langue ; un échec attend la prochaine visite. */
function refresh(base: string, language: string): Promise<void> {
  const current = running.get(language) ?? refreshContent(base, language).catch(() => undefined).finally(() => running.delete(language));
  running.set(language, current);

  return current;
}

/** Écran demandé : le réseau d'abord, sinon l'application gardée, qui lira le contenu gardé. */
async function openPage(request: Request): Promise<Response> {
  const shell = async (): Promise<Response | undefined> => (await caches.open(PROGRAM)).match(SHELL);
  try {
    const answer = await quick(request);

    // Le serveur est en panne : l'application gardée rend encore service
    return answer.status >= 500 ? await shell() ?? answer : answer;
  } catch {
    return await shell() ?? Response.error();
  }
}

/** Fichier du programme : son nom change avec son contenu, la copie gardée est donc toujours juste. */
async function openFile(request: Request): Promise<Response> {
  return await caches.match(request) ?? fetch(request);
}

/** Contenu : gardé s'il est frais, sinon le réseau, sinon gardé quand même. */
async function openContent(request: Request, language: string): Promise<Response> {
  const kept = await (await caches.open(CONTENT)).match(request);
  if (kept && Date.now() - (checkedAt.get(language) ?? 0) < FRESH_MS) return kept;
  try {
    const answer = await quick(request);

    // Copie de secours du serveur : celle du téléphone est au moins aussi récente
    return kept && (answer.status >= 500 || answer.headers.has(SAVED)) ? kept : answer;
  } catch {
    // Sans copie, une vraie erreur : l'écran saura dire « pas d'internet »
    return kept ?? Response.error();
  }
}

worker.addEventListener('install', (event) => { event.waitUntil(keepProgram()); });
worker.addEventListener('activate', (event) => { event.waitUntil(dropOldPrograms().then(() => worker.clients.claim())); });

worker.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== worker.location.origin) return;
  const language = url.searchParams.get('language');
  if (request.mode === 'navigate') event.respondWith(openPage(request));
  else if (__FILES__.includes(url.pathname)) event.respondWith(openFile(request));
  else if (language !== null && !url.pathname.endsWith(`/${LIST}`)) event.respondWith(openContent(request, language));
});

/** L'application, une fois affichée, demande de garder le contenu de sa langue. */
worker.addEventListener('message', (event) => {
  const asked = event.data as { base?: unknown; language?: unknown } | null;
  if (typeof asked?.base !== 'string' || typeof asked.language !== 'string') return;
  event.waitUntil(refresh(asked.base, asked.language).then(() => event.source?.postMessage({ contentReady: true })));
});
