<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Choix court entre deux à quatre options, appliqué tout de suite (affichage, langue). Flèches du clavier acceptées.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 21:00 (écrans, lot E)
-->
<script setup lang="ts" generic="T extends string">
import { IconSize } from '../enums/IconSize';
import { RadioGroupItem, RadioGroupRoot } from 'reka-ui';
import type { ChoiceOption } from '../utils/choice-option';

defineProps<{ label: string; options: readonly ChoiceOption<T>[] }>();
const model = defineModel<T>({ required: true });
const selected = computed({ get: () => model.value as string, set: (value) => { model.value = value as T; } });
</script>

<template>
  <!-- Quatre options : deux rangées, pour que chaque texte reste entier même dans une colonne étroite -->
  <RadioGroupRoot v-model="selected" :aria-label="label" class="grid gap-near" :class="options.length > 3 ? 'grid-cols-2' : 'auto-cols-fr grid-flow-col'">
    <RadioGroupItem v-for="option in options" :key="option.value" :value="option.value" :class="CHIP" class="rounded-md">
      <LaIcon v-if="option.icon" :name="option.icon" :size="IconSize.Small" />{{ option.label }}
    </RadioGroupItem>
  </RadioGroupRoot>
</template>
