/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Extrait de Lucide les seuls tracés listés dans app/tokens/icon-list.ts (npm run generate:icons). S'arrête si un nom n'existe pas.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { ICON_GROUPS } from '../app/tokens/icon-list.ts';

interface LucideSet {
  icons: Record<string, { body: string } | undefined>;
  aliases?: Record<string, { parent: string } | undefined>;
}

const lucide = JSON.parse(readFileSync(createRequire(import.meta.url).resolve('@iconify-json/lucide/icons.json'), 'utf8')) as LucideSet;

/** Tracé d'une icône ; suit les anciens noms gardés par Lucide. */
function body(name: string): string {
  const icon = lucide.icons[name] ?? lucide.icons[lucide.aliases?.[name]?.parent ?? ''];

  if (icon === undefined) {
    throw new Error(`Icône inconnue de Lucide : ${name}`);
  }

  return icon.body;
}

const lines = ICON_GROUPS.flatMap((group) => Object.keys(group.icons)).map((name) => `  '${name}': '${body(name)}',`);

writeFileSync(
  new URL('../app/tokens/icons.generated.ts', import.meta.url),
  `/* Fichier généré par \`npm run generate:icons\`, ne pas modifier : la liste est app/tokens/icon-list.ts. Icônes Lucide, licence ISC. */\n\nexport const ICONS = {\n${lines.join('\n')}\n} as const;\n\nexport type IconName = keyof typeof ICONS;\n`,
);
