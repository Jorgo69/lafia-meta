<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 16:30
 @ Description: Écran sans contenu : image cousue, titre, phrase, actions. Dessin commun de LaEmpty et LaError.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import type { IllustrationName } from '../enums/IllustrationName';
import type { Tint } from '../enums/Tint';
import type { IconName } from '../tokens/icons.generated';
import { TINT } from '../utils/surface-class';

withDefaults(defineProps<{
  title: string;
  text?: string | undefined;
  illustration: IllustrationName;
  tint: Tint;
  /** Petite icône posée sur l'image, pour comprendre sans lire. */
  icon?: IconName | undefined;
  level?: 1 | 2 | 3 | 4;
}>(), { text: undefined, icon: undefined, level: 2 });

defineSlots<{ actions?: () => unknown }>();
</script>

<template>
  <div class="mx-auto flex max-w-message flex-col items-center gap-stack py-stack text-center">
    <div class="relative">
      <div class="stroke-sun grid size-picture-lg place-items-center rounded-full" :class="TINT[tint]"><LaIllustration :name="illustration" class="w-picture" /></div>
      <span v-if="icon" class="stroke-surface absolute end-0 bottom-0 grid size-touch place-items-center rounded-full bg-page text-ink"><LaIcon :name="icon" /></span>
    </div>
    <div>
      <component :is="`h${level}`" class="font-bold" :class="level === 1 ? 'text-title' : 'text-section'">{{ title }}</component>
      <p v-if="text" class="mt-near text-muted">{{ text }}</p>
    </div>
    <div v-if="$slots.actions" class="flex w-full flex-col gap-near"><slot name="actions" /></div>
  </div>
</template>
