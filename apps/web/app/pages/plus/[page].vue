<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 21:00
 @ Description: Page écrite dans l'admin : à propos, vie privée, mentions légales.
-->
<script setup lang="ts">
const route = useRoute('plus-page');
const content = await useContent('page', `pages/${route.params.page}`);
const page = content.data;
const { waiting, failure, retry } = useContentState(content);
const { data: more } = await useContent('more');
const texts = useWebTexts();
// Déjà connu par le menu : le titre n'attend pas
const title = computed(() => page.value?.title ?? more.value?.groups.flatMap((group) => group.links).find((link) => link.to === route.path)?.title ?? '');

useSeoMeta({ title, ogTitle: title });
</script>

<template>
  <SitePage>
    <template #header><LaHeader back="/plus" :title="title" :illustration="page?.illustration"><template #actions><SosButton /></template></LaHeader></template>
    <article v-if="page" class="flex max-w-text flex-col gap-group">
      <LaMessage v-if="!page.checkedOn" tone="warning" :title="texts.pageTrial" />
      <LaBlockView v-for="block in page.blocks" :key="block.id" :block="block" />
    </article>
    <LaLoading v-else-if="waiting" kind="guide" />
    <LaError v-else-if="failure" :kind="failure" :retry="retry" />
  </SitePage>
</template>
