/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Garde-fous du design system : aucune valeur écrite à la main dans un composant, fichiers courts, signature, README à jour, catalogue complet.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { ICON_GROUPS } from '../app/tokens/icon-list';
import { ICONS } from '../app/tokens/icons.generated';
import { cn } from '../app/utils/cn';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SKIPPED = /node_modules|\.nuxt|\.output|test-results|playwright-report|api\/(vendor|storage|bootstrap\/cache)/;

/** Tous les fichiers sources de la couche, chemins relatifs. */
function sources(directory = ''): string[] {
  return readdirSync(join(ROOT, directory), { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (SKIPPED.test(path)) return [];
    if (entry.isDirectory()) return sources(path);

    return /\.(ts|vue|css|py|php|sh)$/.test(entry.name) ? [path] : [];
  });
}

/** La couche, et les applications bâties dessus : mêmes règles partout. */
const APPS = '../../apps';
const files = [...sources(), ...sources(APPS), ...sources('../../deploy')];
/** Livrés par Laravel, gardés tels quels. */
const LARAVEL = /api\/(config\/(?!lafia)|public\/|database\/migrations\/0001)/;
const read = (path: string) => readFileSync(join(ROOT, path), 'utf8');
const generated = (path: string) => /generated|tokens\.css$/.test(path);
const components = files.filter((path) => /components\/La\w+\.vue$/.test(path));

/** Code d'un composant sans ses commentaires. */
const code = (path: string) => read(path).replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '');
/** Tout ce qui porte des classes : composants, catalogue, pages, dessins partagés. */
const drawn = files.filter((path) => /^(\.\.\/\.\.\/apps\/\w+\/)?app\//.test(path) && /\.vue$|-class\.ts$/.test(path));
/** Dessins vectoriels : leurs nombres sont des points du dessin, pas des mesures d'écran. */
const DRAWINGS = /LaIllustration|LaSosButton/;
const measures = read('app/assets/css/measures.css');
/** Noms d'une famille de mesures (« spacing », « radius »…). */
const names = (family: string) => [...measures.matchAll(new RegExp(`--${family}-([a-z][a-z-]*?[a-z]):`, 'g'))].map((match) => match[1] ?? '');
const ROLES = ['tight', 'near', 'item', 'inner', 'stack', 'group', 'part', 'gutter'];

describe('aucune valeur en dur', () => {
  it('ni couleur, ni pixel, ni style écrit dans un composant', () => {
    // Colors.vue montre les couleurs elles-mêmes : seul endroit où un style calculé a un sens
    const offenders = drawn.filter((path) => !path.endsWith('ds/Colors.vue')).filter((path) => /#[0-9a-f]{3,8}\b(?!['"`])|\brgba?\(|\d(px|rem)\b|\sstyle="|:style=/i.test(code(path)));

    expect(offenders).toEqual([]);
  });

  it('aucune classe chiffrée : seulement les noms de measures.css', () => {
    // Restent permis : zéro, un nombre de colonnes, un partage égal (flex-1), un quart de tour, un retournement
    const allowed = /^-?(.*-0|(grid-cols|col-span)-\d|flex-1|rotate-90|scale-[xy]-100)$/;
    const offenders = drawn.flatMap((path) => (code(path).replace(/\sd="[^"]*"/g, '').match(/(?<![\w-])-?[a-z][a-z-]*-(\d[\d./]*|\[[^\]]*\d[^\]]*\])(?![\w-])/g) ?? [])
      .filter((name) => !allowed.test(name) && !(name in ICONS) && !(DRAWINGS.test(path) && name.startsWith('stroke-')))
      .map((name) => `${path} ${name}`));

    expect(offenders).toEqual([]);
  });

  it('aucun nombre passé à la main à un composant', () => {
    expect(components.filter((path) => /\s:[\w-]+="\d+"/.test(code(path)))).toEqual([]);
  });

  it('aucun texte écrit dans un composant : tous viennent de useUiTexts ou de l\'écran', () => {
    const offenders = components.flatMap((path) => {
      const template = code(path).split('<template>').slice(1).join('<template>').replace(/"[^"]*"/g, '""').replace(/\{\{[\s\S]*?\}\}/g, '');
      const written = [...template.matchAll(/>([^<>]*[A-Za-zÀ-ÿ]{2,}[^<>]*)</g)].map((match) => match[1]?.trim() ?? '');
      const accents = code(path).match(/['"`][^'"`\n]*[éèêàçùôî][^'"`\n]*['"`]/g) ?? [];

      // « SOS » est un signe, le même dans toutes les langues
      return [...written, ...accents].filter((text) => text !== 'SOS').map((text) => `${path} ${text}`);
    });

    expect(offenders).toEqual([]);
  });

  it('un écart ou une marge porte un des huit rôles, jamais une taille de bouton', () => {
    const offenders = drawn.flatMap((path) => [...code(path).matchAll(/(?<![\w-])-?(?:gap|[mp][trblxyse]?)-(?:[xy]-)?([a-z][a-z-]*)/g)]
      .filter((match) => ![...ROLES, 'auto', 'px', 'safe', 'dock', 'gesture', 'status'].includes(match[1] ?? '')).map((match) => `${path} ${match[0]}`));

    expect(offenders).toEqual([]);
  });

  it('aucun côté écrit « gauche » ou « droite » : l\'arabe se lit dans l\'autre sens', () => {
    const offenders = drawn.flatMap((path) => (code(path).match(/(?<![\w-])-?(?:[mp][lr]|left|right|border-[lr]|rounded-[lr]|rounded-[tb][lr]|text-(?:left|right))(?:-[a-z0-9]+)*(?=[\s"'`])/g) ?? [])
      .filter((name) => /^-?([mp][lr]|left|right|border-[lr]|rounded-)-|^text-/.test(name)).map((name) => `${path} ${name}`));

    expect(offenders).toEqual([]);
  });

  it('aucune mesure ne porte le nom d\'une classe Tailwind existante (« block » cassait inline-block)', () => {
    expect(names('spacing').length).toBeGreaterThan(20);
    expect(names('spacing').filter((name) => /^(block|flex|grid|table|auto|full|px|size|start|end|none|fit|min|max|screen)$/.test(name))).toEqual([]);
  });

  it.each([['spacing', 'p-0', 'p-'], ['radius', 'rounded-none', 'rounded-'], ['container', 'max-w-full', 'max-w-'], ['scale', 'scale-0', 'scale-'], ['z-index', 'z-0', 'z-'], ['border-width', 'border-0', 'border-'], ['outline-width', 'outline-0', 'outline-'], ['outline-offset', 'outline-offset-0', 'outline-offset-'], ['text-decoration-thickness', 'decoration-0', 'decoration-'], ['text-underline-offset', 'underline-offset-0', 'underline-offset-']])('cn connaît chaque nom de %s', (family, before, prefix) => {
    expect(names(family).length).toBeGreaterThan(0);
    for (const name of names(family)) expect(cn(before, `${prefix}${name}`)).toBe(`${prefix}${name}`);
  });

  it('une épaisseur n\'efface pas une couleur', () => {
    expect(cn('border-line-strong', 'border-frame')).toBe('border-line-strong border-frame');
    expect(cn('outline-focus', 'outline-halo')).toBe('outline-focus outline-halo');
  });
});

it('aucune classe maison ne porte le nom d\'une mesure (« pt-notch » valait 88 px au lieu de la barre d\'état)', () => {
  const own = [...read('app/assets/css/main.css').matchAll(/@utility ([\w-]+)/g)].map((match) => match[1] ?? '');
  expect(own.filter((name) => names('spacing').some((size) => new RegExp(`^(?:[mp][trblxy]?|gap|size|[wh]|inset|top|right|bottom|left)-${size}$`).test(name)))).toEqual([]);
});

describe('garde-fous', () => {
  it('aucun fichier ne dépasse 300 lignes', () => {
    expect(files.filter((path) => read(path).split('\n').length > 300)).toEqual([]);
  });

  it('chaque fichier porte sa signature', () => {
    expect(files.filter((path) => !generated(path) && !LARAVEL.test(path) && !read(path).includes('@ Author: Ibra Le Jorgo'))).toEqual([]);
  });

  it('chaque dossier a un README qui cite tous ses fichiers', () => {
    const missing = files.filter((path) => {
      const readme = join(ROOT, dirname(path), 'README.md');

      return !existsSync(readme) || !readFileSync(readme, 'utf8').includes(basename(path));
    });

    expect(missing).toEqual([]);
  });

  it('chaque composant La* apparaît dans le catalogue ou dans un autre composant', () => {
    const vues = files.filter((path) => path.endsWith('.vue'));
    const orphans = components.filter((path) => !vues.some((other) => other !== path && read(other).includes(`<${basename(path, '.vue')}`)));

    expect(orphans).toEqual([]);
  });

  it('les icônes générées suivent la liste (sinon : npm run generate:icons)', () => {
    expect(Object.keys(ICONS)).toEqual(ICON_GROUPS.flatMap((group) => Object.keys(group.icons)));
  });
});
