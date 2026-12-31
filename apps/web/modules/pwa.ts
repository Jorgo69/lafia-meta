/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Écrit /sw.js à la fin de la construction, avec la liste des fichiers du programme. Rien en développement : une copie gardée cacherait les changements.
 */

import { defineNuxtModule } from '@nuxt/kit';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { join, relative, sep } from 'node:path';

/** Repères de Nuxt pour ses propres mises à jour : inutiles hors ligne, et ils changent à chaque construction. */
const IGNORED = /\/builds\//;

/** Tous les fichiers d'un dossier, en adresses du site (« /_nuxt/entry.js »). */
function addresses(root: string): string[] {
  return readdirSync(root, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => `/${relative(root, join(entry.parentPath, entry.name)).split(sep).join('/')}`)
    .filter((path) => !IGNORED.test(path))
    .sort();
}

export default defineNuxtModule({
  meta: { name: 'lafia-pwa' },
  setup(_options, nuxt) {
    if (nuxt.options.dev) return;
    nuxt.hook('nitro:build:public-assets', (nitro) => {
      const root = nitro.options.output.publicDir;
      const source = readFileSync(join(nuxt.options.rootDir, 'worker/service-worker.ts'), 'utf8');
      const files = addresses(root).filter((path) => path !== '/sw.js');
      // La version suit le contenu réel : sans changement, les téléphones ne retéléchargent rien
      const hash = createHash('sha256').update(source);
      for (const file of files) hash.update(file).update(readFileSync(join(root, file)));
      const code = stripTypeScriptTypes(source)
        .replaceAll('__VERSION__', JSON.stringify(hash.digest('hex').slice(0, 12)))
        .replaceAll('__FILES__', JSON.stringify(files));
      writeFileSync(join(root, 'sw.js'), code);
    });
  },
});
