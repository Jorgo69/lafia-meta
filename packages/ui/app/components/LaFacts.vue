<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 14:44
 @ Description: Chiffres à retenir d'une fiche : délai, montant, durée. Le chiffre en grand, ce qu'il veut dire dessous.
-->
<script setup lang="ts">
import type { FactItem } from '../utils/content-block';
import { SURFACE } from '../utils/surface-class';

defineProps<{ facts: readonly FactItem[] }>();
</script>

<template>
  <ul role="list" class="grid gap-item tablet:auto-cols-fr tablet:grid-flow-col">
    <li v-for="fact in facts" :key="fact.label" class="flex items-center gap-item p-inner" :class="SURFACE">
      <LaIcon v-if="fact.icon" :name="fact.icon" class="text-link" />
      <div class="min-w-0"><p class="text-title font-bold">{{ fact.value }}</p><p class="text-support text-muted">{{ fact.label }}</p></div>
    </li>
  </ul>
</template>
