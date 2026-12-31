<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 21:00
 @ Description: Garder une fiche ou la retirer. Absent d'une fiche sensible : dans un téléphone partagé, la liste parlerait trop.
-->
<script setup lang="ts">
const props = defineProps<{ path: string }>();
const texts = useWebTexts();
const { paths, keep } = useKeptGuides();
const kept = computed({ get: () => paths.value.includes(props.path), set: (value) => keep(props.path, value) });
</script>

<template>
  <LaToggleButton v-model="kept" :off-label="texts.keep" :on-label="texts.kept" off-icon="bookmark" on-icon="bookmark-check" />
</template>
