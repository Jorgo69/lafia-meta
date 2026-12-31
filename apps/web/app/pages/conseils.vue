<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 20:10
 @ Description: Conseils du quotidien, par thème. Chacun se déplie et mène, s'il le faut, à la page utile.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
const content = await useContent('tips');
const advice = content.data;
const { waiting, failure, retry } = useContentState(content);
const texts = useWebTexts();
const chosen = ref<string[]>([]);
const shown = computed(() => (advice.value?.tips ?? []).filter((tip) => chosen.value.length === 0 || chosen.value.includes(tip.category)));

useSeoMeta({ title: () => advice.value?.title, ogTitle: () => advice.value?.title, description: () => advice.value?.tips.map((tip) => tip.title).join(', ') });
</script>

<template>
  <SitePage>
    <template #header>
      <LaHeader back="/" :title="advice?.title ?? ''" :illustration="advice?.illustration"><template #actions><SosButton /></template></LaHeader>
    </template>
    <template v-if="advice">
      <LaMessage v-if="!advice.checkedOn" tone="warning" :title="texts.tipsTrial" />
      <LaFilterChips v-model="chosen" :label="texts.themes" :options="advice.categories" />
      <ul role="list" class="grid items-start gap-item desktop:grid-cols-2">
        <li v-for="tip in shown" :key="tip.id">
          <LaDisclosure :title="tip.title">
            <p>{{ tip.text }}</p>
            <LaOriginal v-if="tip.original" :label="texts.inFrench"><p class="font-bold">{{ tip.original.title }}</p><p>{{ tip.original.text }}</p></LaOriginal>
            <LaLink v-if="tip.to && tip.linkText" :to="tip.to">{{ tip.linkText }}</LaLink>
          </LaDisclosure>
        </li>
      </ul>
    </template>
    <LaLoading v-else-if="waiting" />
    <LaError v-else-if="failure" :kind="failure" :retry="retry" />
  </SitePage>
</template>
