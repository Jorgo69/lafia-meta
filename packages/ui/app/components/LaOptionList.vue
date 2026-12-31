<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Liste d'options, avec recherche quand elle est longue. Utilisée par LaSelect, dans un panneau au téléphone ou sous le champ sur grand écran.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
-->
<script setup lang="ts" generic="T extends string">
import { IconSize } from '../enums/IconSize';
import { ListboxContent, ListboxFilter, ListboxItem, ListboxItemIndicator, ListboxRoot } from 'reka-ui';
import { LIST_SEARCH_FROM } from '../tokens/behavior';
import type { ChoiceOption } from '../utils/choice-option';

const props = defineProps<{
  options: readonly ChoiceOption<T>[];
  selected: T | null;
  label: string;
}>();
const emit = defineEmits<{ select: [value: T] }>();

const texts = useUiTexts();
const query = ref('');
const searchable = computed(() => props.options.length > LIST_SEARCH_FROM);
const shown = computed(() => props.options.filter((option) => matchesSearch(`${option.label} ${option.hint ?? ''}`, query.value)));

/** Transmet le choix ; un second appui sur l'option déjà choisie la garde. */
function choose(value: unknown): void {
  const option = props.options.find((item) => item.value === (value ?? props.selected));
  if (option) emit('select', option.value);
}
</script>

<template>
  <ListboxRoot :model-value="selected ?? ''" :aria-label="label" highlight-on-hover class="flex min-h-0 flex-col" @update:model-value="choose">
    <!-- Collée en haut du panneau (même marge que lui) : reste visible quand la liste défile -->
    <div v-if="searchable" class="sticky -top-inner z-raised -mt-inner bg-page pt-inner pb-item">
      <div :class="fieldClass({ invalid: false, disabled: false })" class="flex h-control items-center gap-near px-inner">
        <LaIcon name="search" :size="IconSize.Small" class="text-muted" />
        <ListboxFilter v-model="query" auto-focus autocomplete="off" :placeholder="texts.search" :aria-label="texts.search" :class="FIELD_INNER" />
      </div>
    </div>
    <p v-if="shown.length === 0" role="status" class="px-item py-near text-muted">{{ fillText(texts.noResult, { query }) }}</p>
    <ListboxContent v-show="shown.length > 0" :aria-label="label" class="rounded-md outline-focus foc:outline-halo foc:outline-solid">
      <ListboxItem v-for="option in shown" :key="option.value" :value="option.value" :class="OPTION_ROW">
        <LaIcon v-if="option.icon" :name="option.icon" />
        <span class="min-w-0 flex-1">{{ option.label }}<span v-if="option.hint" class="mt-tight block text-support font-normal text-muted">{{ option.hint }}</span></span>
        <ListboxItemIndicator><LaIcon name="check" :size="IconSize.Small" /></ListboxItemIndicator>
      </ListboxItem>
    </ListboxContent>
  </ListboxRoot>
</template>
