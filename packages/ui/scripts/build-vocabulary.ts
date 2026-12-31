/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Donne à l'API les noms du design system (npm run generate:vocabulary) : icônes, images, couleurs. Elle refuse ainsi un nom qui n'existe pas.
 */

import { writeFileSync } from 'node:fs';
import { IllustrationName } from '../app/enums/IllustrationName.ts';
import { NoteKind } from '../app/enums/NoteKind.ts';
import { Tint } from '../app/enums/Tint.ts';
import { COLOR_TOKENS } from '../app/tokens/color-tokens.ts';
import { ICONS } from '../app/tokens/icons.generated.ts';

const names = {
  icons: Object.keys(ICONS),
  illustrations: Object.values(IllustrationName),
  tints: Object.values(Tint),
  notes: Object.values(NoteKind),
  colors: COLOR_TOKENS.map((token) => token.name),
};

writeFileSync(new URL('../../../apps/api/contract/design.json', import.meta.url), `${JSON.stringify(names, null, 2)}\n`);
