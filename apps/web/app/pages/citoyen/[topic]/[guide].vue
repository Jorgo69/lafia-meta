<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 18:20
 @ Description: Une fiche : quoi faire, ce que dit la loi, qui appeler, d'où ça vient. Une situation dangereuse à montrer propose de partir vite.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 21:00 (écrans, lot E)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 20:10 (lot F)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
const route = useRoute('citoyen-topic-guide');
const content = await useContent('guide', `guides/${route.params.guide}`);
const guide = content.data;
const { waiting, failure, retry } = useContentState(content);
const { data: entries } = await useContent('search');
const texts = useWebTexts();
const share = useShare();
// Déjà connu par la liste : le titre n'attend pas
const title = computed(() => guide.value?.title ?? entries.value?.find((entry) => entry.value === route.path)?.label ?? '');
const parent = computed(() => `/citoyen/${route.params.topic}`);
// Une fiche a une seule adresse : sous une autre rubrique, elle n'existe pas
watch(guide, (value) => { if (value && value.topic.to !== parent.value) showError({ statusCode: 404 }); }, { immediate: true });

useSeoMeta({ title, ogTitle: title, ogType: 'article' });
</script>

<template>
  <SitePage>
    <template #header>
      <LaHeader :back="parent" :title="title" :illustration="guide?.illustration">
        <template #actions><LaIconButton icon="share-2" :label="texts.share" variant="brand" @click="share(title)" /><SosButton /></template>
      </LaHeader>
    </template>

    <QuickExit v-if="guide?.sensitive" />
    <div v-if="guide" class="grid items-start gap-group desktop:grid-cols-lead">
      <!-- Fiche encore vide : sur téléphone, les numéros à appeler passent devant -->
      <article class="flex max-w-text flex-col gap-group" :class="{ 'max-desktop:order-last': guide.blocks.length === 0 }">
        <template v-if="guide.blocks.length > 0">
          <div v-if="!guide.sensitive"><KeepGuide :path="route.path" /></div>
          <LaMessage v-if="!guide.verified" tone="warning" :title="texts.guideTrial" />
          <BlockList :blocks="guide.blocks" :original="guide.original" />
        </template>
        <LaEmpty v-else :title="texts.guideComing" :text="texts.guideComingText" illustration="work" />
      </article>
      <!-- Fiche sensible : au téléphone, qui appeler passe avant toute lecture -->
      <aside class="flex flex-col gap-group desktop:sticky desktop:top-stack" :class="{ 'max-desktop:contents': guide.sensitive }">
        <section v-if="guide.numbers.length > 0" class="flex flex-col gap-inner" :class="{ 'max-desktop:order-first': guide.sensitive }">
          <h2 class="text-section font-bold">{{ texts.whoToCall }}</h2>
          <LaList :label="texts.whoToCall"><LaCallRow v-for="item in guide.numbers" :key="item.number" v-bind="item" /></LaList>
        </section>
        <section v-if="guide.related.length > 0" class="flex flex-col gap-inner">
          <h2 class="text-section font-bold">{{ texts.related }}</h2>
          <GuideList :label="texts.related" :guides="guide.related" />
        </section>
      </aside>
    </div>
    <LaLoading v-else-if="waiting" kind="guide" />
    <LaError v-else-if="failure" :kind="failure" :retry="retry" />
  </SitePage>
</template>
