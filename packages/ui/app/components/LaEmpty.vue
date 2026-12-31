<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 16:30
 @ Description: Rien à montrer : dit ce qui manque et propose quoi faire, jamais un simple « vide ».
-->
<script setup lang="ts">
import { IllustrationName } from '../enums/IllustrationName';
import { Tint } from '../enums/Tint';
import type { IconName } from '../tokens/icons.generated';

withDefaults(defineProps<{
  /** Ce qui manque (« Aucune fiche gardée »). */
  title: string;
  /** Quoi faire. */
  text?: string | undefined;
  illustration?: IllustrationName;
  tint?: Tint;
  icon?: IconName | undefined;
  level?: 1 | 2 | 3 | 4;
}>(), { text: undefined, illustration: IllustrationName.Empty, tint: Tint.Green, icon: undefined, level: 2 });

defineSlots<{ actions?: () => unknown }>();
</script>

<template>
  <LaState :title="title" :text="text" :illustration="illustration" :tint="tint" :icon="icon" :level="level">
    <template v-if="$slots.actions" #actions><slot name="actions" /></template>
  </LaState>
</template>
