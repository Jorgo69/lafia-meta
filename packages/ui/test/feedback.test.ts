/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 16:30
 * @ Description: Règles des retours : situation d'erreur, file des messages, geste qui ferme un panneau, dates.
 */

import { describe, expect, it } from 'vitest';
import { MessageTone } from '../app/enums/MessageTone';
import { TOAST_ACTION_DURATION_MS, TOAST_DURATION_MS, TOAST_MAX } from '../app/tokens/behavior';
import { errorKind } from '../app/utils/error-kind';
import { formatDay } from '../app/utils/format-day';
import { MESSAGE } from '../app/utils/surface-class';
import { swipeCloses } from '../app/utils/swipe';
import { addToast, toastDuration, type Toast } from '../app/utils/toast-queue';

describe('situation d\'erreur', () => {
  it.each([[404, true, 'notFound'], [410, true, 'notFound'], [429, true, 'busy'], [503, true, 'busy'], [500, true, 'server'], [400, true, 'server'], [undefined, true, 'offline'], [0, true, 'offline'], [500, false, 'offline']] as const)('code %s, en ligne %s : %s', (status, online, expected) => {
    expect(errorKind(status, online)).toBe(expected);
  });
});

describe('messages passagers', () => {
  const toast = (id: number, title: string, more: Partial<Toast> = {}): Toast => ({ id, tone: MessageTone.Success, title, ...more });

  it('le même message est remplacé, jamais empilé', () => {
    expect(addToast([toast(1, 'Copié'), toast(2, 'Envoyé')], toast(3, 'Copié')).map((shown) => shown.id)).toEqual([2, 3]);
  });

  it('le plus ancien laisse sa place', () => {
    const shown = [1, 2, 3, 4, 5].reduce<Toast[]>((all, id) => addToast(all, toast(id, `Message ${id}`)), []);
    expect(shown).toHaveLength(TOAST_MAX);
    expect(shown.at(-1)?.id).toBe(5);
  });

  it('une erreur reste, une action laisse plus de temps', () => {
    expect(toastDuration(toast(1, 'x', { tone: MessageTone.Danger }))).toBe(Number.POSITIVE_INFINITY);
    expect(toastDuration(toast(1, 'x', { action: { label: 'Annuler', run: () => {} } }))).toBe(TOAST_ACTION_DURATION_MS);
    expect(toastDuration(toast(1, 'x'))).toBe(TOAST_DURATION_MS);
  });

  it('chaque sens a son fond et son texte', () => {
    for (const tone of Object.values(MessageTone)) expect(MESSAGE[tone]).toMatch(/bg-\S+ text-\S+/);
  });
});

describe('panneau tiré', () => {
  it.each([['loin, lentement', 200, 2000, 400, true], ['peu, d\'un coup sec', 60, 50, 400, true], ['peu, lentement', 60, 800, 400, false], ['vers le haut', -200, 50, 400, false], ['sans durée mesurée', 0, 0, 400, false]] as const)('%s', (_name, distance, duration, height, expected) => {
    expect(swipeCloses(distance, duration, height)).toBe(expected);
  });
});

it('date en toutes lettres, vide si elle est fausse', () => {
  expect(formatDay('2026-12-31', 'fr-BJ')).toBe('31 décembre 2026');
  expect(formatDay('', 'fr-BJ')).toBe('');
  expect(formatDay('bientôt', 'fr-BJ')).toBe('');
});
