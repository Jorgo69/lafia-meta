<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 14:44
 @ Description: Petite étiquette d'état : vérifié, ouvert, à venir. Toujours un texte, avec une icône si elle aide.
-->
<script setup lang="ts">
import { BadgeTone } from '../enums/BadgeTone';
import { IconSize } from '../enums/IconSize';
import type { IconName } from '../tokens/icons.generated';
import { BADGE } from '../utils/surface-class';

withDefaults(defineProps<{ label: string; tone?: BadgeTone; icon?: IconName | undefined }>(), { tone: BadgeTone.Neutral, icon: undefined });
</script>

<template>
  <span class="stroke-sun inline-flex items-center gap-tight rounded-full px-near py-tight text-caption font-bold" :class="BADGE[tone]">
    <LaIcon v-if="icon" :name="icon" :size="IconSize.Small" />{{ label }}
  </span>
</template>
