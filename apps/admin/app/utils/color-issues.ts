/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Couleurs changées qui ne se lisent plus : contraste sous le minimum (WCAG AA), dans un des trois modes.
 */

import type { ColorChange } from '../../../web/shared/types/content';
import { COLOR_TOKENS } from '@lafia/ui/app/tokens/color-tokens';
import { contrastRatio } from '@lafia/ui/app/tokens/contrast';

export const MODES = ['light', 'dark', 'sun'] as const;
export type Mode = (typeof MODES)[number];

export interface ColorIssue { name: string; role: string; other: string; mode: Mode; ratio: number }

const HEX = /^#[0-9a-f]{6}$/i;

/** @returns chaque paire illisible où une couleur changée intervient */
export function colorIssues(changes: readonly ColorChange[]): ColorIssue[] {
  const changed = new Map(changes.map((change) => [change.name, change]));
  const value = (name: string, mode: Mode): string => (changed.get(name) ?? COLOR_TOKENS.find((token) => token.name === name))?.[mode] ?? '';

  return COLOR_TOKENS.flatMap((token) => MODES.flatMap((mode) => {
    if (!token.on || !(changed.has(token.name) || changed.has(token.on))) return [];
    const [one, two] = [value(token.name, mode), value(token.on, mode)];
    if (!HEX.test(one) || !HEX.test(two)) return [];
    const ratio = contrastRatio(one, two);
    const other = COLOR_TOKENS.find((item) => item.name === token.on)?.role ?? '';

    return ratio < (token.min ?? 4.5) ? [{ name: token.name, role: token.role, other, mode, ratio }] : [];
  }));
}
