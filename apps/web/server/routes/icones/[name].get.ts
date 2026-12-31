/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Une icône de l'application, dessinée à la demande puis gardée en mémoire.
 */

import { APP_ICONS } from '../../../shared/utils/app-icons';
import { SITE_FALLBACK } from '../../../shared/utils/site-fallback';

const made = new Map<string, Promise<Buffer>>();

export default defineEventHandler(async (event) => {
  const icon = APP_ICONS.find((item) => `${item.name}.png` === getRouterParam(event, 'name'));
  if (!icon) throw createError({ statusCode: 404 });
  const site = await readSite(event).catch(() => SITE_FALLBACK);
  // Six icônes, redessinées quand la couleur du site change
  const key = `${icon.name}|${siteColor(site, 'brand')}`;
  const image = made.get(key) ?? appIcon(site, icon.size, icon.full);
  made.set(key, image);
  setHeaders(event, { 'content-type': 'image/png', 'cache-control': 'public, max-age=604800' });

  return image;
});
