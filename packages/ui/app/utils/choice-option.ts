/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 13:10
 * @ Description: Une réponse possible, commune à tous les composants de choix.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 17:30 (écrans, lot A)
 */

import type { IconName } from '../tokens/icons.generated';

export interface ChoiceOption<T extends string = string> {
  value: T;
  label: string;
  /** Précision sous le libellé. */
  hint?: string;
  icon?: IconName;
  /** Autres mots qui mènent à ce choix, jamais affichés (« patron, paie »). */
  keywords?: string;
  /** Nombre de résultats derrière ce choix. */
  count?: number;
  disabled?: boolean;
}
