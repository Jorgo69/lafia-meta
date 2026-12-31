<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 18:20
 @ Description: Une rubrique de droits et ses fiches.
-->
<script setup lang="ts">
const route = useRoute('citoyen-topic');
const content = await useContent('topic', `topics/${route.params.topic}`);
const topic = content.data;
const { waiting, failure, retry } = useContentState(content);
// Déjà connu par la rubrique touchée : le titre n'attend pas
const { data: citizen } = await useContent('citizen');
const known = computed(() => topic.value ?? citizen.value?.topics.find((item) => item.to === route.path));

useSeoMeta({ title: () => known.value?.title, ogTitle: () => known.value?.title, description: () => known.value?.hint });
</script>

<template>
  <SitePage>
    <template #header>
      <LaHeader back="/citoyen" :title="known?.title ?? ''" :illustration="known?.illustration"><template #actions><SosButton /></template></LaHeader>
    </template>
    <GuideList v-if="topic" :label="topic.title" :guides="topic.guides" />
    <LaLoading v-else-if="waiting" />
    <LaError v-else-if="failure" :kind="failure" :retry="retry" />
  </SitePage>
</template>
