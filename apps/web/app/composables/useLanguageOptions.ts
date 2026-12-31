/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Langues à choisir, avec où en est chacune : la personne sait à quoi s'attendre avant de toucher.
 */

import type { ChoiceOption } from '@lafia/ui/app/utils/choice-option';
import type { Site, SiteLanguage } from '#shared/types/content';

/** Tout traduit, en pour cent. */
const FULL = 100;

export function useLanguageOptions(site: Readonly<Ref<Site>>): ComputedRef<ChoiceOption[]> {
  const texts = useWebTexts();

  /** Rien à dire d'une langue finie et relue. */
  function hint(language: SiteLanguage): string {
    if (language.reviewed) return '';
    if (language.progress === 0) return texts.value.languageEmpty;

    return language.progress === FULL ? texts.value.languageUnreviewed : fillText(texts.value.languageOngoing, { percent: language.progress });
  }

  return computed(() => site.value.languages.map((language) => ({ value: language.value, label: language.label, hint: hint(language) })));
}
