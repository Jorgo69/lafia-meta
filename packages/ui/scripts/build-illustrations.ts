/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:40
 * @ Description: Tire de LaIllustration.vue des dessins autonomes, couleurs comprises (npm run generate:illustrations) : images de partage et icônes de l'application, où le CSS n'existe pas.
 */

import vue from '@vitejs/plugin-vue';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { computed, createSSRApp, type Component } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { IllustrationName } from '../app/enums/IllustrationName.ts';
import { COLOR_TOKENS } from '../app/tokens/color-tokens.ts';

/** Couleur d'un jeton, telle qu'en thème clair. */
const color = (name: string): string => {
  const found = COLOR_TOKENS.find((token) => token.name === name);
  if (!found) throw new Error(`Couleur inconnue : ${name}`);

  return found.light;
};

/** Couture du design system, lue dans main.css pour ne pas la recopier. */
const stitch = [...(/@utility stitch \{([^}]*)\}/.exec(readFileSync(new URL('../app/assets/css/main.css', import.meta.url), 'utf8'))?.[1] ?? '').matchAll(/([\w-]+):\s*([^;]+);/g)];

/** Remplace les classes d'un tracé par des attributs que tout lecteur SVG comprend. */
function inline(classes: string): string {
  const attributes = new Map<string, string>();
  for (const name of classes.split(/\s+/)) {
    if (name === 'stitch') {
      for (const [, key = '', value = ''] of stitch) attributes.set(key, value);
    } else if (name === 'fill-none') attributes.set('fill', 'none');
    else if (/^stroke-\d+$/.test(name)) attributes.set('stroke-width', name.slice('stroke-'.length));
    else if (/^(fill|stroke)-cloth-/.test(name)) attributes.set(name.split('-')[0] ?? '', color(name.slice(name.indexOf('-') + 1)));
  }

  return [...attributes].map(([key, value]) => `${key}="${value}"`).join(' ');
}

// Le composant compte sur l'import automatique de Nuxt, absent ici
Object.assign(globalThis, { computed });
const root = fileURLToPath(new URL('..', import.meta.url));
const server = await createServer({ root, configFile: false, plugins: [vue()], server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error', ssr: { external: ['vue'] } });
const loaded = await server.ssrLoadModule('/app/components/LaIllustration.vue') as { default: Component };

const lines: string[] = [];
for (const name of Object.values(IllustrationName)) {
  const html = await renderToString(createSSRApp(loaded.default, { name, onBrand: true }));
  const body = html.replace(/<!--.*?-->/g, '').replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/class="([^"]*)"/g, (_, classes: string) => inline(classes));
  const viewBox = /viewBox="([^"]*)"/.exec(html)?.[1] ?? '';
  lines.push(`  '${name}': { viewBox: '${viewBox}', body: '${body}' },`);
}
await server.close();

writeFileSync(
  new URL('../app/tokens/illustrations.generated.ts', import.meta.url),
  `/* Fichier généré par \`npm run generate:illustrations\`, ne pas modifier : les dessins sont dans app/components/LaIllustration.vue. */\n\nimport type { IllustrationName } from '../enums/IllustrationName';\n\nexport const ILLUSTRATIONS: Record<IllustrationName, { viewBox: string; body: string }> = {\n${lines.join('\n')}\n};\n`,
);
