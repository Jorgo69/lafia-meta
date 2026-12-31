<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Case à cocher : toute la ligne se touche.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 17:10 (lot 4 : tailles nommées ; lot 7 : admin)
-->
<script setup lang="ts">
import { IconSize } from '../enums/IconSize';
import { CheckboxIndicator, CheckboxRoot } from 'reka-ui';

withDefaults(defineProps<{
  label: string;
  hint?: string | undefined;
  disabled?: boolean;
  /** Libellé lu mais pas affiché (ligne d'un tableau). */
  hideLabel?: boolean;
  /** Une partie seulement de ce que la case résume est cochée. */
  partial?: boolean;
}>(), { hint: undefined, disabled: false, hideLabel: false, partial: false });
const model = defineModel<boolean>({ default: false });
const id = useId();
</script>

<template>
  <label :for="id" class="flex min-h-square items-start py-near" :class="[disabled ? 'cursor-not-allowed text-muted' : 'cursor-pointer', hideLabel ? 'w-square justify-center' : 'gap-item']">
    <CheckboxRoot
      :id="id"
      :model-value="partial ? 'indeterminate' : model"
      :disabled="disabled"
      class="flex size-check shrink-0 items-center justify-center rounded-sm border-frame border-line-strong bg-page text-on-action outline-focus transition-colors duration-fast hov:border-ink foc:outline-halo foc:outline-offset-halo foc:outline-solid data-[state=checked]:border-action data-[state=checked]:bg-action data-[state=indeterminate]:border-action data-[state=indeterminate]:bg-action data-disabled:border-dashed data-disabled:border-line-strong data-disabled:bg-sunken data-disabled:text-muted"
      @update:model-value="model = $event === true"
    >
      <CheckboxIndicator><LaIcon :name="partial ? 'minus' : 'check'" :size="IconSize.Small" /></CheckboxIndicator>
    </CheckboxRoot>
    <span :class="{ 'sr-only': hideLabel }">{{ label }}<span v-if="hint" class="mt-tight block text-support text-muted">{{ hint }}</span></span>
  </label>
</template>
