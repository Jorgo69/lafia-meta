/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Lecture du contenu par le serveur du site, à la même source que les écrans.
 */

import type { H3Event } from 'h3';
import type { HomeContent, SearchEntry, Site } from '../../shared/types/content';

/** Lit un contenu dans la langue de l'original. */
const read = <T>(event: H3Event, path: string): Promise<T> => event.$fetch<unknown>(`${useRuntimeConfig(event).public.apiBase}/${path}`) as Promise<T>;

export const readSite = (event: H3Event): Promise<Site> => read(event, 'site');
export const readSearch = (event: H3Event): Promise<SearchEntry[]> => read(event, 'search');
export const readHome = (event: H3Event): Promise<HomeContent> => read(event, 'home');
