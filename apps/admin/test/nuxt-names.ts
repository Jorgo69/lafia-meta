/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Donne aux tests les noms que Nuxt importe tout seul dans l'admin.
 */

import { entryName } from '../app/utils/entry-data';
import { SCREEN } from '../app/utils/screen-texts';

Object.assign(globalThis, { SCREEN, entryName });
