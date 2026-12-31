<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Une réponse parmi quelques-unes, toutes visibles : lignes, ou cartes avec une grande icône pour se passer de la lecture. À poser dans un LaField groupé.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
-->
<script setup lang="ts" generic="T extends string">
import { IconSize } from '../enums/IconSize';
import { RadioGroupIndicator, RadioGroupItem, RadioGroupRoot } from 'reka-ui';
import type { ChoiceOption } from '../utils/choice-option';

withDefaults(defineProps<{
  options: readonly ChoiceOption<T>[];
  /** Cartes côte à côte, icône au-dessus du texte. */
  cards?: boolean;
}>(), { cards: false });

const model = defineModel<T | null>({ default: null });
const texts = useUiTexts();
const field = useField();
const id = useId();
// Reka attend une chaîne ; « rien de choisi » reste null pour l'écran
const selected = computed({ get: () => model.value ?? '', set: (value) => { model.value = value as T; } });

field.validate(() => (field.required.value && model.value === null ? texts.value.chooseOne : undefined));
</script>

<template>
  <RadioGroupRoot
    v-model="selected"
    :aria-labelledby="field.labelId"
    :aria-describedby="field.describedBy.value"
    :aria-invalid="field.invalid.value || undefined"
    :class="cards ? 'grid grid-cols-2 gap-item tablet:grid-cols-3' : 'grid gap-near'"
  >
    <label v-for="(option, index) in options" :key="option.value" :for="`${id}-${index}`" :class="cn(CHOICE_ROW, cards && 'flex-col justify-center gap-item py-stack text-center last:odd:col-span-2 tablet:last:odd:col-span-1', field.invalid.value && 'border-on-danger')">
      <LaIcon v-if="option.icon" :name="option.icon" :size="cards ? IconSize.Huge : IconSize.Medium" />
      <span class="min-w-0" :class="{ 'flex-1': !cards }"><span :class="{ 'font-bold': cards }">{{ option.label }}</span><span v-if="option.hint" class="mt-tight block text-support">{{ option.hint }}</span></span>
      <RadioGroupItem :id="`${id}-${index}`" :value="option.value" :disabled="option.disabled ?? false" class="flex size-mark shrink-0 items-center justify-center rounded-full border-frame border-line-strong bg-page outline-none data-[state=checked]:border-action">
        <RadioGroupIndicator class="block size-dot rounded-full bg-action" />
      </RadioGroupItem>
    </label>
  </RadioGroupRoot>
</template>
