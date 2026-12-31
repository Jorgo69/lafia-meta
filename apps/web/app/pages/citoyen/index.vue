<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 18:20
 @ Description: 229 Citoyen : les rubriques de droits, puis les nouvelles lois.
-->
<script setup lang="ts">
const content = await useContent('citizen');
const citizen = content.data;
const { waiting, failure, retry } = useContentState(content);
const site = await useSite();
const texts = useWebTexts();
// Le nom du menu tient le titre pendant le chargement
const title = computed(() => citizen.value?.title ?? site.value.menu.find((entry) => entry.to === '/citoyen')?.label ?? '');

useSeoMeta({ title, ogTitle: title, description: () => citizen.value?.topicsTitle });
</script>

<template>
  <SitePage>
    <template #header>
      <LaHeader :name="title" :title="citizen?.topicsTitle ?? title" :illustration="citizen?.illustration"><template #actions><SosButton /></template></LaHeader>
    </template>
    <template v-if="citizen">
      <div class="grid grid-cols-2 gap-item desktop:grid-cols-3 desktop:gap-stack"><LaTopicCard v-for="topic in citizen.topics" :key="topic.to" v-bind="topic" :level="2" /></div>
      <section class="flex flex-col gap-inner">
        <div><h2 class="text-section font-bold">{{ citizen.lawsTitle }}</h2><p class="mt-tight text-support text-muted">{{ citizen.lawsHint }}</p></div>
        <LawList :label="citizen.lawsTitle" :laws="citizen.laws.slice(0, 3)" />
        <div><LaButton to="/citoyen/lois" variant="secondary">{{ texts.allLaws }}</LaButton></div>
      </section>
    </template>
    <LaLoading v-else-if="waiting" kind="cards" />
    <LaError v-else-if="failure" :kind="failure" :retry="retry" />
  </SitePage>
</template>
