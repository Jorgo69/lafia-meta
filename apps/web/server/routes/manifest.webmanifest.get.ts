/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Carte d'identité de l'application installée : nom, icônes, couleurs, raccourcis, tirés des réglages du site.
 */

import { APP_ICONS, iconPath } from '../../shared/utils/app-icons';
import { SITE_FALLBACK } from '../../shared/utils/site-fallback';

/** Appui long sur l'icône : au plus trois raccourcis tiennent partout. */
const MAX_SHORTCUTS = 3;
/** Plus petite icône acceptée pour installer. */
const MIN_ICON = 192;

export default defineEventHandler(async (event) => {
  // L'installation doit marcher même si l'API ne répond pas
  const [site, home] = await Promise.all([readSite(event).catch(() => SITE_FALLBACK), readHome(event).catch(() => null)]);
  setHeaders(event, { 'content-type': 'application/manifest+json', 'cache-control': 'public, max-age=3600' });

  return {
    id: '/',
    name: site.name,
    short_name: site.name,
    description: home?.seo.description ?? '',
    lang: site.language,
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: siteColor(site, 'brand'),
    theme_color: siteColor(site, 'brand'),
    icons: APP_ICONS.filter((icon) => icon.size >= MIN_ICON).map((icon) => ({ src: iconPath(icon.name), sizes: `${icon.size}x${icon.size}`, type: 'image/png', purpose: icon.full ? 'maskable' : 'any' })),
    shortcuts: [{ name: site.emergency.title, url: '/urgences' }, ...site.menu.filter((entry) => entry.to !== '/').map((entry) => ({ name: entry.label, url: entry.to }))].slice(0, MAX_SHORTCUTS),
  };
});
