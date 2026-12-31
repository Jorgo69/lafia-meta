<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 14:44
 @ Description: Icône sur un carré de tissu : repère d'une carte ou d'une ligne, pour s'y retrouver sans lire.
-->
<script setup lang="ts">
import { Tint } from '../enums/Tint';
import type { IconName } from '../tokens/icons.generated';
import { TINT } from '../utils/surface-class';

withDefaults(defineProps<{ icon: IconName; tint?: Tint }>(), { tint: Tint.Indigo });
</script>

<template>
  <span class="stroke-sun grid size-square shrink-0 place-items-center rounded-md" :class="TINT[tint]"><LaIcon :name="icon" /></span>
</template>
