/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: D'où vient le contenu : l'API d'abord, sinon sa dernière bonne réponse, sinon la copie embarquée. Une panne de l'API ne vide jamais le site.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

/** Au-delà, l'API est traitée comme en panne : la page n'attend pas plus. */
const PATIENCE_MS = 3000;
/** Réponse réutilisée sans rien demander : une publication se voit donc en moins d'une minute. */
const FRESH_MS = 60_000;
/** Après une panne, un court répit : sinon chaque page attendrait à son tour. */
const REST_MS = 10_000;
/** Une cinquantaine de contenus par langue ; au-delà, on repart de zéro. */
const MAX_KEPT = 2000;

interface Kept { body: string; etag: string; at: number }
export interface Served { body: string; saved: boolean }

const kept = new Map<string, Kept>();
/** Contenus retirés du site : la copie embarquée les a peut-être encore, elle ne doit pas les faire revenir. */
const gone = new Set<string>();
let restUntil = 0;
/** Version du contenu, lue dans la liste « offline », et moment où elle a changé. */
let version = '';
let changedAt = 0;

/** Une réponse d'avant le dernier changement ne se mélange pas avec le nouveau contenu. */
const isCurrent = (one: Kept): boolean => one.at >= changedAt;

/** Garde une réponse ; la plus ancienne s'en va quand il n'y a plus de place. */
function keep(key: string, one: Kept): void {
  kept.delete(key);
  const [oldest] = kept.keys();
  if (kept.size >= MAX_KEPT && oldest !== undefined) kept.delete(oldest);
  kept.set(key, one);
}

/** Nouvelle version annoncée aux téléphones : tout le reste doit être redemandé avant de leur être donné. */
function noteVersion(body: string): void {
  const next = (JSON.parse(body) as { version: string }).version;
  if (next !== version) changedAt = Date.now();
  version = next;
}

/** Oublie un contenu retiré, dans toutes les langues. */
function forget(path: string, known: boolean): void {
  for (const key of [...kept.keys()]) if (key.startsWith(`${path}?`)) kept.delete(key);
  // Seulement une vraie page : des adresses inventées rempliraient la mémoire
  if (known) gone.add(path);
}

/** Une langue inconnue vaut l'original : elle ne doit ni prendre de place, ni interroger l'API. */
async function knownLanguage(origin: string, language: string): Promise<string> {
  if (language === '') return '';
  const site = JSON.parse((await openContent(origin, 'site', '')).body) as { languages: { value: string }[] };

  return site.languages.some((one) => one.value === language) ? language : '';
}

/** Copie embarquée dans le site, écrite par `php artisan lafia:snapshot`. */
let snapshot: Promise<Record<string, unknown>> | undefined;
function readSnapshot(): Promise<Record<string, unknown>> {
  snapshot ??= useStorage('assets:server').getItem<Record<string, unknown>>('content.json').then((pages) => pages ?? {});

  return snapshot;
}

/** La langue demandée si la copie l'a, sinon l'original. */
async function fromSnapshot(path: string, language: string): Promise<Served> {
  const pages = await readSnapshot();
  const page = pages[`${path}?language=${language}`] ?? pages[path];
  if (page === undefined) throw createError({ statusCode: 404 });

  return { body: JSON.stringify(page), saved: true };
}

/** Ce qui reste quand l'API ne répond pas. */
function fallback(path: string, language: string, last: Kept | undefined): Promise<Served> | Served {
  // Réponse d'une version passée : marquée, pour qu'un téléphone ne la range pas avec les nouvelles
  if (last) return { body: last.body, saved: !isCurrent(last) };
  if (gone.has(path)) throw createError({ statusCode: 404 });
  // La liste d'une vieille copie ferait remplacer, dans les téléphones, un contenu plus récent
  if (path === 'offline') throw createError({ statusCode: 503 });

  return fromSnapshot(path, language);
}

/**
 * @param origin - adresse de l'API ; vide : le site vit sur sa copie (développement, démonstration)
 * @param path - contenu demandé (« guides/louer »)
 * @param asked - langue demandée ; vide : l'original
 */
export async function openContent(origin: string, path: string, asked: string): Promise<Served> {
  if (!origin) return { ...await fromSnapshot(path, asked), saved: false };
  const language = await knownLanguage(origin, asked);
  const key = `${path}?language=${language}`;
  const last = kept.get(key);
  if (last && isCurrent(last) && Date.now() - last.at < FRESH_MS) return { body: last.body, saved: false };
  if (Date.now() < restUntil) return fallback(path, language, last);

  // L'heure du départ : une publication pendant la réponse la rend déjà ancienne
  const at = Date.now();
  let answer: Response;
  try {
    answer = await fetch(`${origin}/api/v1/${key}`, { headers: last ? { 'if-none-match': last.etag } : {}, signal: AbortSignal.timeout(PATIENCE_MS) });
  } catch {
    restUntil = Date.now() + REST_MS;

    return fallback(path, language, last);
  }
  if (answer.status === 304 && last) {
    keep(key, { ...last, at });

    return { body: last.body, saved: false };
  }
  if (answer.status === 404) {
    forget(path, last !== undefined || path in await readSnapshot());
    throw createError({ statusCode: 404 });
  }
  if (!answer.ok) return fallback(path, language, last);

  const body = await answer.text();
  gone.delete(path);
  if (path === 'offline') noteVersion(body);
  keep(key, { body, etag: answer.headers.get('etag') ?? '', at });

  return { body, saved: false };
}
