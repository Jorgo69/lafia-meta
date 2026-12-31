<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Filtres en pastilles : « Tous » en premier, puis chaque choix avec son nombre de résultats. Une pastille active porte une coche.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
-->
<script setup lang="ts" generic="T extends string">
import { IconSize } from '../enums/IconSize';
import type { ChoiceOption } from '../utils/choice-option';

const props = withDefaults(defineProps<{
  label: string;
  options: readonly ChoiceOption<T>[];
  /** Plusieurs choix à la fois ; sinon le nouveau remplace l'ancien. */
  multiple?: boolean;
  /** Texte de la première pastille (« Toutes les fiches »). */
  allLabel?: string | undefined;
}>(), { multiple: false, allLabel: undefined });

/** Choix actifs ; vide veut dire « Tous ». */
const model = defineModel<T[]>({ required: true });
const texts = useUiTexts();

/** Un second appui retire le filtre. */
function toggle(value: T): void {
  if (model.value.includes(value)) {
    model.value = model.value.filter((item) => item !== value);
  } else {
    model.value = props.multiple ? [...model.value, value] : [value];
  }
}
</script>

<template>
  <div role="group" :aria-label="label" class="flex flex-wrap gap-near">
    <button type="button" :aria-pressed="model.length === 0" :data-state="model.length === 0 ? 'checked' : undefined" :class="CHIP" class="rounded-full" @click="model = []">
      <LaIcon v-if="model.length === 0" name="check" :size="IconSize.Small" />{{ allLabel ?? texts.all }}
    </button>
    <button v-for="option in options" :key="option.value" type="button" :aria-pressed="model.includes(option.value)" :data-state="model.includes(option.value) ? 'checked' : undefined" :class="CHIP" class="rounded-full" @click="toggle(option.value)">
      <LaIcon v-if="model.includes(option.value)" name="check" :size="IconSize.Small" /><LaIcon v-else-if="option.icon" :name="option.icon" :size="IconSize.Small" />
      {{ option.label }}<span v-if="option.count !== undefined" class="font-normal">{{ option.count }}</span>
    </button>
  </div>
</template>
