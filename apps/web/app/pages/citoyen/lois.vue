<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 18:20
 @ Description: Nouvelles lois : nom simple, numéro, date, et lien vers le texte officiel.
-->
<script setup lang="ts">
const content = await useContent('citizen');
const citizen = content.data;
const { waiting, failure, retry } = useContentState(content);
const texts = useWebTexts();
const title = computed(() => citizen.value?.lawsTitle ?? texts.value.allLaws);

useSeoMeta({ title, ogTitle: title, description: () => citizen.value?.lawsHint });
</script>

<template>
  <SitePage>
    <template #header><LaHeader back="/citoyen" :title="title"><template #actions><SosButton /></template></LaHeader></template>
    <template v-if="citizen"><p class="max-w-text">{{ citizen.lawsHint }}</p><LawList :label="title" :laws="citizen.laws" /></template>
    <LaLoading v-else-if="waiting" />
    <LaError v-else-if="failure" :kind="failure" :retry="retry" />
  </SitePage>
</template>
