/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Image d'une page partagée (« /partage/citoyen/travail.png »). Seuls les titres du site s'y écrivent : personne ne peut faire dire autre chose à Lafia.
 */

import type { IllustrationName } from '@lafia/ui/app/enums/IllustrationName';

/** Assez pour toutes les pages ; un titre ou une couleur changés laissent une vieille image derrière eux. */
const MAX_MADE = 100;
/** Images déjà faites. */
const made = new Map<string, Promise<Buffer>>();

export default defineEventHandler(async (event) => {
  const path = `/${(getRouterParam(event, 'path') ?? '').replace(/\.png$/, '')}`;
  const [site, entries, home] = await Promise.all([readSite(event), readSearch(event), readHome(event)]);
  // Page absente de la recherche (accueil, réglages) : l'image générale
  const title = entries.find((entry) => entry.value === path)?.label ?? home.title;
  const illustration: IllustrationName = home.topics.find((topic) => path.startsWith(topic.to))?.illustration ?? home.illustration;

  const key = JSON.stringify([site.name, title, illustration, site.colors]);
  const image = made.get(key) ?? shareImage(site, title, illustration);
  if (made.size >= MAX_MADE) made.clear();
  made.set(key, image);
  setHeaders(event, { 'content-type': 'image/png', 'cache-control': 'public, max-age=3600' });

  return image;
});
