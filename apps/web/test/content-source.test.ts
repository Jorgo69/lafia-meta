/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Panne de l'API : le site garde sa dernière réponse, sinon sa copie ; il ne fait jamais revenir une fiche retirée.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { colorStyles } from '../shared/utils/color-styles';

const API = 'http://api.test';
const answers = vi.fn<typeof fetch>();
let open: typeof import('../server/utils/content-source').openContent;

/** Ce que Nitro donne au serveur du site. */
beforeEach(async () => {
  vi.resetModules();
  vi.useFakeTimers();
  vi.stubGlobal('fetch', answers.mockReset());
  vi.stubGlobal('useStorage', () => ({ getItem: async () => ({ home: { title: 'copie' }, 'home?language=en': { title: 'copy' }, site: { languages: [{ value: 'fr' }, { value: 'fon' }] }, 'guides/retiree': 'vieille copie', offline: { version: '1' } }) }));
  vi.stubGlobal('createError', (issue: { statusCode: number }) => Object.assign(new Error('refus'), issue));
  ({ openContent: open } = await import('../server/utils/content-source'));
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const live = (text: string) => new Response(text, { headers: { etag: '"a"' } });

it('sans API réglée, la copie sert de contenu', async () => {
  expect(await open('', 'home', '')).toEqual({ body: '{"title":"copie"}', saved: false });
  expect((await open('', 'home', 'en')).body).toBe('{"title":"copy"}');
  expect((await open('', 'home', 'ddn')).body).toBe('{"title":"copie"}');
  expect(answers).not.toHaveBeenCalled();
});

it('une réponse sert une minute, puis se revérifie sans se retélécharger', async () => {
  answers.mockResolvedValueOnce(live('"neuf"')).mockResolvedValueOnce(new Response(null, { status: 304 }));
  await open(API, 'home', '');
  await open(API, 'home', '');
  expect(answers).toHaveBeenCalledTimes(1);
  vi.advanceTimersByTime(61_000);
  expect((await open(API, 'home', '')).body).toBe('"neuf"');
  expect(answers.mock.lastCall?.[1]?.headers).toEqual({ 'if-none-match': '"a"' });
});

it('panne : la dernière réponse d\'abord, la copie sinon, et on n\'insiste pas', async () => {
  answers.mockResolvedValueOnce(live('"neuf"')).mockRejectedValue(new Error('coupé'));
  await open(API, 'home', '');
  vi.advanceTimersByTime(61_000);
  expect(await open(API, 'home', '')).toEqual({ body: '"neuf"', saved: false });
  expect(await open(API, 'home', 'fon')).toEqual({ body: '{"title":"copie"}', saved: true });
  expect(answers).toHaveBeenCalledTimes(2);
  // Une vieille liste ferait remplacer le contenu des téléphones
  await expect(async () => open(API, 'offline', '')).rejects.toMatchObject({ statusCode: 503 });
});

it('une fiche retirée ne revient pas pendant une panne', async () => {
  answers.mockResolvedValueOnce(live('"fiche"')).mockResolvedValueOnce(new Response(null, { status: 404 })).mockRejectedValue(new Error('coupé'));
  await open(API, 'guides/retiree', '');
  vi.advanceTimersByTime(61_000);
  await expect(open(API, 'guides/retiree', '')).rejects.toMatchObject({ statusCode: 404 });
  await expect(open(API, 'guides/retiree', '')).rejects.toMatchObject({ statusCode: 404 });
});

it('nouvelle version : aucun téléphone ne reçoit une page d\'avant sans le savoir', async () => {
  const list = (version: string) => live(JSON.stringify({ version }));
  answers.mockResolvedValueOnce(list('1')).mockResolvedValueOnce(live('"ancien numéro"'));
  await open(API, 'offline', '');
  vi.advanceTimersByTime(59_000);
  await open(API, 'site', '');
  vi.advanceTimersByTime(2000);
  // La liste change ; « site » n'a que deux secondes, mais il date d'avant
  answers.mockResolvedValueOnce(list('2')).mockResolvedValueOnce(live('"nouveau numéro"'));
  await open(API, 'offline', '');
  expect((await open(API, 'site', '')).body).toBe('"nouveau numéro"');

  answers.mockResolvedValueOnce(list('3')).mockRejectedValue(new Error('coupé'));
  vi.advanceTimersByTime(61_000);
  await open(API, 'offline', '');
  expect(await open(API, 'site', '')).toEqual({ body: '"nouveau numéro"', saved: true });
});

it('une langue inventée vaut l\'original et ne prend pas de place', async () => {
  answers.mockImplementation(async (url) => live(String(url).includes('/site?') ? '{"languages":[{"value":"fr"},{"value":"fon"}]}' : JSON.stringify(String(url))));
  for (const language of ['aaa', 'aab', 'aac']) expect((await open(API, 'home', language)).body).toContain('home?language="');
  expect(answers).toHaveBeenCalledTimes(2);
  expect((await open(API, 'home', 'fon')).body).toContain('language=fon');
});

it('couleurs de l\'admin : trois modes, et rien d\'autre qu\'une couleur n\'entre', () => {
  const blue = { name: 'brand', light: '#112233', dark: '#223344', sun: '#334455' };
  expect(colorStyles([blue])).toBe('html:root{--la-brand:#112233}html[data-theme="dark"]{--la-brand:#223344}html[data-theme="sun"]{--la-brand:#334455}');
  expect(colorStyles([{ ...blue, light: 'red;}body{display:none' }])).not.toContain('display');
});
