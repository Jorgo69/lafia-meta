/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:30
 * @ Description: Réglages embarqués dans le site. Si l'API ne répond pas, le menu et les numéros d'urgence restent là.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 17:55 (écrans, lot B)
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 19:36 (lot F)
 */

import saved from '../data/site.json';
import type { Site } from '../types/content';

/** Écrits par `php artisan lafia:snapshot`, jamais à la main. */
export const SITE_FALLBACK = saved as Site;
