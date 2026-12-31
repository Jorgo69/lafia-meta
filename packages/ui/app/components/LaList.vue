<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 14:44
 @ Description: Liste de lignes (LaRow) dans un même cadre, séparées par un trait.
-->
<script setup lang="ts">
import { SURFACE } from '../utils/surface-class';

/** Nom lu de la liste, quand aucun titre ne la précède. */
defineProps<{ label?: string }>();
</script>

<template>
  <!-- role : sans puces, Safari n'annoncerait plus une liste -->
  <ul role="list" :aria-label="label" class="divide-y divide-line overflow-hidden" :class="SURFACE"><slot /></ul>
</template>
