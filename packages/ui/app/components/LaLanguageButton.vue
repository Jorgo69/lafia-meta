<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:00
 @ Description: Choix de la langue, dans l'en-tête : montre la langue en cours, ouvre la liste. Les langues viennent de l'admin.
-->
<script setup lang="ts" generic="T extends string">
import { ButtonSize } from '../enums/ButtonSize';
import { ButtonVariant } from '../enums/ButtonVariant';
import type { ChoiceOption } from '../utils/choice-option';

const props = defineProps<{ languages: readonly ChoiceOption<T>[] }>();
const model = defineModel<T>({ required: true });
const texts = useUiTexts();
const open = ref(false);
const current = computed(() => props.languages.find((language) => language.value === model.value)?.label ?? texts.value.language);

/** Garde la langue et referme. */
function select(value: T): void {
  model.value = value;
  open.value = false;
}
</script>

<template>
  <LaButton icon="languages" :variant="ButtonVariant.Brand" :size="ButtonSize.Small" aria-haspopup="dialog" @click="open = true"><span class="sr-only">{{ texts.language }} </span>{{ current }}</LaButton>
  <LaSheet v-model:open="open" :title="texts.language">
    <LaOptionList :options="languages" :selected="model" :label="texts.language" @select="select" />
  </LaSheet>
</template>
