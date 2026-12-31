/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Copie les textes d'origine du site et des composants vers l'API (npm run generate:texts) : l'admin peut alors les changer et les traduire un par un.
 */

import { writeFileSync } from 'node:fs';
import { FRENCH_UI_TEXTS } from '../../../packages/ui/app/composables/useUiTexts.ts';
import { FRENCH_WEB_TEXTS } from '../app/composables/useWebTexts.ts';

writeFileSync(new URL('../../api/contract/texts.json', import.meta.url), `${JSON.stringify({ site: FRENCH_WEB_TEXTS, components: FRENCH_UI_TEXTS }, null, 2)}\n`);
