/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Contenu embarqué dans le site, lu comme le ferait le serveur. Écrit par php artisan lafia:snapshot.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:07 (langues)
 */

import saved from '../server/assets/content.json';
import type { CitizenContent, Guide, HomeContent, MoreContent, OfflineContent, PageContent, PharmaciesContent, SearchEntry, TipsContent, UssdContent } from '../shared/types/content';

const pages = saved as unknown as Record<string, unknown>;

export const HOME = pages.home as HomeContent;
export const SEARCH = pages.search as SearchEntry[];
export const CITIZEN = pages.citizen as CitizenContent;
export const USSD = pages.ussd as UssdContent;
export const PHARMACIES = pages.pharmacies as PharmaciesContent;
export const TIPS = pages.tips as TipsContent;
export const MORE = pages.more as MoreContent;
export const OFFLINE = pages.offline as OfflineContent;
export const guideOf = (slug: string) => pages[`guides/${slug}`] as Guide | undefined;
export const PAGES = Object.fromEntries(Object.entries(pages).filter(([path]) => path.startsWith('pages/') && !path.includes('?')).map(([path, page]) => [path.replace('pages/', ''), page as PageContent]));
