<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 18:20
 @ Description: Liste de fiches : titre, ce qu'on y trouve, icône.
-->
<script setup lang="ts">
import type { GuideSummary } from '#shared/types/content';

defineProps<{ label: string; guides: readonly GuideSummary[] }>();
</script>

<template>
  <LaList :label="label"><LaRow v-for="guide in guides" :key="guide.to" v-bind="guide" /></LaList>
</template>
