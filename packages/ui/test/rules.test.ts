/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Règles pures : thème appliqué, dessin des boutons, fusion des classes.
 */

import { runInNewContext } from 'node:vm';
import { describe, expect, it, vi } from 'vitest';
import { ActionStatus } from '../app/enums/ActionStatus';
import { ButtonSize } from '../app/enums/ButtonSize';
import { ButtonVariant } from '../app/enums/ButtonVariant';
import { isThemeMode, ThemeMode } from '../app/enums/ThemeMode';
import { buttonClass, type ButtonLook } from '../app/utils/button-class';
import { cn } from '../app/utils/cn';
import { THEME_SCRIPT } from '../app/utils/theme-script';

/** Exécute le script de tête avec un choix gardé et une préférence du téléphone. */
function themeFor(stored: string | null, prefersDark: boolean): unknown {
  const setAttribute = vi.fn();
  runInNewContext(THEME_SCRIPT, {
    localStorage: { getItem: () => stored },
    window: { matchMedia: () => ({ matches: prefersDark }) },
    document: { documentElement: { setAttribute } },
  });

  return setAttribute.mock.calls[0]?.[1];
}

describe('thème', () => {
  it.each([
    [null, false, 'light'], [null, true, 'dark'], ['system', true, 'dark'], ['light', true, 'light'], ['dark', false, 'dark'], ['sun', true, 'sun'], ['nimporte', false, 'light'],
  ])('choix %s, téléphone sombre %s : %s', (stored, prefersDark, expected) => {
    expect(themeFor(stored, prefersDark)).toBe(expected);
  });

  it('refuse un choix inconnu venu du stockage', () => {
    expect(isThemeMode(ThemeMode.Sun)).toBe(true);
    expect(isThemeMode('rose')).toBe(false);
  });
});

describe('boutons', () => {
  const look: ButtonLook = { variant: ButtonVariant.Primary, size: ButtonSize.Medium, status: ActionStatus.Idle, disabled: false, block: false, iconOnly: false };

  it('garde la même forme au repos, en attente et réussi', () => {
    const shapes = [ActionStatus.Idle, ActionStatus.Pending, ActionStatus.Done].map((status) => buttonClass({ ...look, status }).split(' ').filter((name) => /^(min-h|px|py|text-body|rounded)/.test(name)));
    expect(shapes[1]).toEqual(shapes[0]);
    expect(shapes[2]).toEqual(shapes[0]);
  });

  it('désactivé : pointillés, plus de survol', () => {
    const classes = buttonClass({ ...look, disabled: true });
    expect(classes).toContain('border-dashed');
    expect(classes).not.toContain('hov:');
  });

  it('ne confond pas la taille et la couleur du texte', () => {
    expect(cn('text-label', 'text-ink')).toBe('text-label text-ink');
    expect(cn('text-label', 'text-body')).toBe('text-body');
  });

  it('un espacement nommé remplace le précédent', () => {
    expect(cn('p-near', 'p-inner')).toBe('p-inner');
    expect(cn('px-item py-near', 'py-stack')).toBe('px-item py-stack');
  });
});
