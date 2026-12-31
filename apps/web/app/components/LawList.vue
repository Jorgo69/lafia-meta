<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 18:20
 @ Description: Lois récentes, avec leur nom simple et le lien vers le texte officiel.
-->
<script setup lang="ts">
import type { Law } from '#shared/types/content';

defineProps<{ label: string; laws: readonly Law[] }>();
</script>

<template>
  <LaList :label="label"><LaRow v-for="law in laws" :key="law.to" :title="law.title" :hint="law.reference" icon="landmark" tint="yellow" :to="law.to" /></LaList>
</template>
