/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Réécrit app/assets/css/tokens.css à partir de app/tokens/color-tokens.ts (npm run generate:tokens).
 */

import { writeFileSync } from 'node:fs';
import { renderTokens } from '../app/tokens/render-tokens.ts';

writeFileSync(new URL('../app/assets/css/tokens.css', import.meta.url), renderTokens());
