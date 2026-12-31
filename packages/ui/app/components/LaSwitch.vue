<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Interrupteur : un réglage appliqué tout de suite. Allumé, le bouton change de côté, de couleur et porte une coche.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import { IconSize } from '../enums/IconSize';
import { SwitchRoot, SwitchThumb } from 'reka-ui';

withDefaults(defineProps<{ label: string; hint?: string | undefined; disabled?: boolean }>(), { hint: undefined, disabled: false });
const model = defineModel<boolean>({ default: false });
const id = useId();
</script>

<template>
  <label :for="id" class="flex min-h-tall items-center justify-between gap-stack py-near" :class="disabled ? 'cursor-not-allowed text-muted' : 'cursor-pointer'">
    <span>{{ label }}<span v-if="hint" class="mt-tight block text-support text-muted">{{ hint }}</span></span>
    <SwitchRoot
      :id="id"
      v-model="model"
      :disabled="disabled"
      class="flex h-track w-tall shrink-0 items-center rounded-full border-frame border-line-strong bg-page px-tight outline-focus transition-colors duration-fast hov:border-ink foc:outline-halo foc:outline-offset-halo foc:outline-solid data-[state=checked]:border-action data-[state=checked]:bg-action data-disabled:border-dashed data-disabled:border-line-strong data-disabled:bg-sunken"
    >
      <SwitchThumb class="flex size-mark items-center justify-center rounded-full bg-line-strong text-action transition-transform duration-base ease-out data-[state=checked]:translate-x-slide rtl:data-[state=checked]:-translate-x-slide data-[state=checked]:bg-page">
        <LaIcon v-if="model" name="check" :size="IconSize.Small" />
      </SwitchThumb>
    </SwitchRoot>
  </label>
</template>
