/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Éléments d'une autre nature, pour choisir ou nommer un lien (rubrique, réseau, numéro).
 */

import type { ContentField, EntryRow } from '#shared/types/admin';
import type { ChoiceOption } from '@lafia/ui/app/utils/choice-option';

/**
 * @param fields - champs affichés ; seuls les liens sont chargés
 * @returns choix possibles, par nature
 */
export function useReferences(fields: () => readonly ContentField[]) {
  const options = useState<Record<string, ChoiceOption[]>>('references', () => ({}));

  watch(() => fields().flatMap((field) => (field.of ? [field.of] : [])), async (types) => {
    const { typeOf } = await useNuxtApp().runWithContext(useSchema);
    await Promise.all(types.map(async (type) => {
      const name = typeOf(type).fields[0]?.name ?? '';
      const rows = await callApi<EntryRow[]>('entries', { query: { type } });
      const list = rows.filter((row) => row.status !== 'archived').map((row) => ({ value: row.slug, label: String(row.data[name] ?? row.slug) }));
      options.value = { ...options.value, [type]: list };
    })).catch(() => undefined);
  }, { immediate: true });

  /** Nom lisible d'un repère ; le repère lui-même tant que la liste n'est pas là. */
  const nameOf = (type: string, slug: string): string => options.value[type]?.find((option) => option.value === slug)?.label ?? slug;

  return { options, nameOf };
}
