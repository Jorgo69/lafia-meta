<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Choix dans une liste : panneau plein pouce au téléphone, liste sous le champ sur grand écran.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
-->
<script setup lang="ts" generic="T extends string">
import { PopoverContent, PopoverPortal, PopoverRoot, PopoverTrigger } from 'reka-ui';
import type { ChoiceOption } from '../utils/choice-option';

const props = withDefaults(defineProps<{
  options: readonly ChoiceOption<T>[];
  placeholder?: string | undefined;
  disabled?: boolean;
}>(), { placeholder: undefined, disabled: false });

const model = defineModel<T | null>({ default: null });
const texts = useUiTexts();
const field = useField();
const wide = useWideScreen();
const open = ref(false);
const chosen = computed(() => props.options.find((option) => option.value === model.value));

field.validate(() => (field.required.value && model.value === null ? texts.value.chooseOne : undefined));

/** Garde le choix et referme. */
function select(value: T): void {
  model.value = value;
  open.value = false;
}
</script>

<template>
  <PopoverRoot v-if="wide" v-model:open="open">
    <PopoverTrigger as-child :disabled="disabled">
      <LaSelectTrigger :option="chosen" :placeholder="placeholder" :disabled="disabled" :open="open" />
    </PopoverTrigger>
    <PopoverPortal>
      <PopoverContent align="start" :aria-label="field.label.value" :class="cn(FLOATING, 'max-h-list data-[side=bottom]:mt-near data-[side=top]:mb-near w-(--reka-popover-trigger-width) p-inner outline-none data-[state=closed]:animate-vanish data-[state=open]:animate-appear')">
        <LaOptionList :options="options" :selected="model" :label="field.label.value" @select="select" />
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
  <template v-else>
    <LaSelectTrigger :option="chosen" :placeholder="placeholder" :disabled="disabled" :open="open" @click="open = true" />
    <LaSheet v-model:open="open" :title="field.label.value || texts.choose">
      <LaOptionList :options="options" :selected="model" :label="field.label.value" @select="select" />
    </LaSheet>
  </template>
</template>
