/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 14:44
 * @ Description: Contenu d'une fiche tel que l'admin le fournira.
 */

import type { IconName } from '../tokens/icons.generated';

/** Une étape : une action, en peu de mots. */
export interface StepItem {
  title: string;
  text?: string;
}

/** Un chiffre à retenir : délai, montant, durée. */
export interface FactItem {
  value: string;
  label: string;
  icon?: IconName;
}
