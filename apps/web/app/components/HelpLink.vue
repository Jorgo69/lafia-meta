<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 21:45
 @ Description: Au bas de chaque page : dire une erreur ou proposer une traduction.
-->
<script setup lang="ts">
const site = await useSite();
const texts = useWebTexts();
const route = useRoute();
/** Ces pages servent déjà à aider. */
const HELPING = ['/plus/aider', '/plus/traduire'];
const shown = computed(() => site.value.community && !HELPING.includes(route.path));
</script>

<template>
  <p v-if="shown"><LaLink :to="`/plus/aider?page=${route.path}`">{{ texts.helpLink }}</LaLink></p>
</template>
