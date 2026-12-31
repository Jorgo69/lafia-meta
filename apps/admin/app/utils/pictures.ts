/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Choix d'image, d'icône et de couleur, avec leur nom en français.
 */

import { IllustrationName } from '@lafia/ui/app/enums/IllustrationName';
import { Tint } from '@lafia/ui/app/enums/Tint';
import { ICON_GROUPS } from '@lafia/ui/app/tokens/icon-list';
import type { IconName } from '@lafia/ui/app/tokens/icons.generated';
import type { ChoiceOption } from '@lafia/ui/app/utils/choice-option';

/** Icônes, celles des situations d'abord : ce sont elles qu'on cherche pour une fiche. */
const ICON_CHOICES: ChoiceOption[] = [...ICON_GROUPS]
  .sort((one, other) => Number(other.title === 'Situations') - Number(one.title === 'Situations'))
  .flatMap((group) => Object.entries(group.icons).map(([name, label]) => ({ value: name, label, icon: name as IconName })));

/** Par nature de champ. */
export const PICTURES: Partial<Record<string, ChoiceOption[]>> = {
  icon: ICON_CHOICES,
  illustration: Object.values(IllustrationName).map((name) => ({ value: name, label: SCREEN.illustrations[name] })),
  tint: Object.values(Tint).map((tint) => ({ value: tint, label: SCREEN.tints[tint] })),
};
