<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 14:44
 @ Description: Étapes d'une fiche, dans l'ordre. Pendant l'écoute, l'étape lue est mise en avant.
-->
<script setup lang="ts">
import type { StepItem } from '../utils/content-block';

withDefaults(defineProps<{
  steps: readonly StepItem[];
  /** Étape en cours d'écoute, à partir de 0 ; -1 : aucune. */
  current?: number;
  level?: 3 | 4;
}>(), { current: -1, level: 3 });

/** Complément d'une étape : bouton d'appel, modèle de lettre. */
defineSlots<{ step?: (props: { step: StepItem; index: number }) => unknown }>();
</script>

<template>
  <ol role="list" class="flex flex-col">
    <li v-for="(step, index) in steps" :key="index" class="group flex gap-item" :aria-current="index === current ? 'step' : undefined">
      <div class="flex flex-col items-center">
        <!-- Le numéro est déjà annoncé par la liste -->
        <span aria-hidden="true" class="grid size-track shrink-0 place-items-center rounded-full bg-action font-bold text-on-action transition-colors duration-base group-aria-[current=step]:bg-accent group-aria-[current=step]:text-on-accent">{{ index + 1 }}</span>
        <span aria-hidden="true" class="w-tight flex-1 bg-line group-last:hidden" />
      </div>
      <div class="min-w-0 flex-1 pb-stack group-last:pb-0">
        <!-- Même hauteur que le rond : le titre s'aligne sur le numéro -->
        <component :is="`h${level}`" class="flex min-h-track items-center font-bold group-aria-[current=step]:underline group-aria-[current=step]:decoration-thick group-aria-[current=step]:underline-offset-line">{{ step.title }}</component>
        <p v-if="step.text" class="mt-tight">{{ step.text }}</p>
        <div v-if="$slots.step" class="mt-near empty:hidden"><slot name="step" :step="step" :index="index" /></div>
      </div>
    </li>
  </ol>
</template>
