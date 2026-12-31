/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Dessins hors de l'écran : icônes de l'application et images de partage, en PNG, avec les couleurs et la police du design system.
 */

import { Resvg } from '@resvg/resvg-js';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { IllustrationName } from '@lafia/ui/app/enums/IllustrationName';
import { COLOR_TOKENS } from '@lafia/ui/app/tokens/color-tokens';
import { ILLUSTRATIONS } from '@lafia/ui/app/tokens/illustrations.generated';
import type { Site } from '../../shared/types/content';
import { SHARE_SIZE } from '../../shared/utils/app-icons';
import { wrapTitle } from '../../shared/utils/wrap-title';

/** Couleur en thème clair : celle réglée dans l'admin, sinon celle du design system. */
export const siteColor = (site: Site, name: string): string => (site.colors.find((color) => color.name === name) ?? COLOR_TOKENS.find((token) => token.name === name))?.light ?? '';

/** Mesures de l'image de partage. */
const CARD = { ...SHARE_SIZE, margin: 80, title: 72, line: 90, brand: 44, picture: 380 };

const FONTS = ['lafia-sans-regular.ttf', 'lafia-sans-bold.ttf'];

/** Rend un texte sûr dans un dessin SVG. */
const escape = (text: string): string => text.replace(/[&<>"]/g, (sign) => `&#${sign.charCodeAt(0)};`);

/** Un dessin du design system, posé dans un carré. */
const picture = (name: IllustrationName, x: number, y: number, size: number): string =>
  `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="${ILLUSTRATIONS[name].viewBox}">${ILLUSTRATIONS[name].body}</svg>`;

/** Police du site, posée une fois dans un dossier temporaire : la bibliothèque ne lit que des fichiers. */
let fonts: Promise<string[]> | undefined;
async function placeFonts(): Promise<string[]> {
  const folder = await mkdtemp(join(tmpdir(), 'lafia-'));

  return Promise.all(FONTS.map(async (name) => {
    await writeFile(join(folder, name), await useStorage('assets:server').getItemRaw(name) as Uint8Array);

    return join(folder, name);
  }));
}

/** Transforme un dessin en PNG. */
async function toPng(svg: string, width: number): Promise<Buffer> {
  fonts ??= placeFonts();

  return new Resvg(svg, { fitTo: { mode: 'width', value: width }, font: { fontFiles: await fonts, loadSystemFonts: false, defaultFontFamily: 'Lafia Sans' } }).render().asPng();
}

/** Image montrée quand on partage un lien : nom du site, titre, dessin de la rubrique. */
export function shareImage(site: Site, title: string, illustration: IllustrationName): Promise<Buffer> {
  const { width, height, margin, title: size, line, brand, picture: side } = CARD;
  const lines = wrapTitle(title, width - side - margin * 2.5, size);
  const top = (height - lines.length * line) / 2 + size;
  const text = lines.map((row, index) => `<text x="${margin}" y="${top + index * line}" font-size="${size}" font-weight="700">${escape(row)}</text>`).join('');

  return toPng(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" font-family="Lafia Sans" fill="${siteColor(site, 'on-brand')}">`
    + `<rect width="${width}" height="${height}" fill="${siteColor(site, 'brand')}"/><rect y="${height - margin / 4}" width="${width}" height="${margin / 4}" fill="${siteColor(site, 'accent')}"/>`
    + `<text x="${margin}" y="${margin + brand / 2}" font-size="${brand}" font-weight="700" fill="${siteColor(site, 'accent')}">${escape(site.name)}</text>${text}`
    + `${picture(illustration, width - side - margin, (height - side) / 2, side)}</svg>`, width);
}

/** Icône de l'application. `full` : fond jusqu'aux bords, le téléphone découpe lui-même la forme. */
export function appIcon(site: Site, size: number, full: boolean): Promise<Buffer> {
  // Le dessin reste dans le rond central que tous les téléphones gardent
  const side = full ? 62 : 74;

  return toPng(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="${full ? 0 : 22}" fill="${siteColor(site, 'brand')}"/>${picture('hello', (100 - side) / 2, (100 - side) / 2, side)}</svg>`, size);
}
