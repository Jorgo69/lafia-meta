/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 13:10
 * @ Description: Lien entre LaField et le champ qu'il entoure : identifiants, erreur, message passager, compteur. Un champ posé seul fonctionne aussi.
 */

import type { InjectionKey, Ref } from 'vue';

export interface FieldContext {
  id: string;
  labelId: string | undefined;
  /** Libellé : sert aussi de titre au panneau de choix. */
  label: Readonly<Ref<string>>;
  describedBy: Readonly<Ref<string | undefined>>;
  invalid: Readonly<Ref<boolean>>;
  required: Readonly<Ref<boolean>>;
  /** Message court, quelques secondes (« Seulement des chiffres »). */
  flash: (message: string) => void;
  /** Règle du champ : rend le problème déjà traduit, ou undefined. Relue à chaque changement. */
  validate: (rule: () => string | undefined) => void;
  /** Le champ a été rempli puis quitté : son problème peut se montrer. */
  touch: () => void;
  /** Compteur d'un texte long. */
  count: (value: { current: number; max: number }) => void;
}

export const FIELD_KEY: InjectionKey<FieldContext> = Symbol('la-field');

/** Contexte du LaField parent, ou un contexte neutre pour un champ seul. */
export function useField(): FieldContext {
  return inject(FIELD_KEY, () => ({
    id: useId(),
    labelId: undefined,
    label: ref(''),
    describedBy: ref(undefined),
    invalid: ref(false),
    required: ref(false),
    flash: () => undefined,
    validate: () => undefined,
    touch: () => undefined,
    count: () => undefined,
  }), true);
}

/** Un champ inscrit auprès de LaForm : montre son problème et dit s'il en a un. */
export type FieldCheck = () => boolean;
export const FORM_KEY: InjectionKey<(check: FieldCheck) => () => void> = Symbol('la-form');
