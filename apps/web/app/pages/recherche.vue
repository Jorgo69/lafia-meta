<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:30
 @ Description: Réponses de la recherche, au fil de la frappe. Tout se passe dans le téléphone, rien n'est envoyé ni gardé.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 18:20 (écrans, lot C)
-->
<script setup lang="ts">
const [content, { data: home }] = await Promise.all([useContent('search'), useContent('home')]);
const entries = content.data;
const { waiting, failure, retry } = useContentState(content);
const query = useSearchQuery();
const texts = useWebTexts();
const found = computed(() => filterOptions(entries.value ?? [], query.value));
const asked = computed(() => query.value.trim() !== '');
/** Dit à voix haute à chaque frappe : le nombre de réponses, ou qu'il n'y en a pas. */
const announced = computed(() => {
  if (!asked.value) return '';

  return found.value.length > 0 ? count.value : fillText(texts.value.nothingFound, { query: query.value.trim() });
});
const count = computed(() => (found.value.length === 1 ? texts.value.oneResult : fillText(texts.value.results, { count: found.value.length })));

useHead({ title: () => texts.value.searchTitle, meta: [{ name: 'robots', content: 'noindex' }] });
</script>

<template>
  <SitePage>
    <template #header>
      <LaHeader back="/" :title="texts.searchTitle">
        <template #actions><SosButton /></template>
        <LaSearch v-model="query" :label="texts.searchTitle" :placeholder="texts.searchPlaceholder" />
      </LaHeader>
    </template>

    <LaLoading v-if="waiting" />
    <LaError v-else-if="failure" :kind="failure" :retry="retry" />
    <template v-else>
      <p role="status" class="sr-only">{{ announced }}</p>
      <section v-if="found.length > 0" class="flex flex-col gap-inner">
        <h2 class="text-section font-bold">{{ count }}</h2>
        <LaList><LaRow v-for="entry in found" :key="entry.value" :title="entry.label" :hint="entry.hint" :icon="entry.icon" :to="entry.value" /></LaList>
      </section>
      <template v-else>
        <LaEmpty v-if="asked" :title="fillText(texts.nothingFound, { query: query.trim() })" :text="texts.nothingFoundText" />
        <section v-if="home" class="flex flex-col gap-inner">
          <h2 class="text-section font-bold">{{ home.topicsTitle }}</h2>
          <LaList><LaRow v-for="topic in home.topics" :key="topic.to" :title="topic.title" :hint="topic.hint" icon="scale" :tint="topic.tint" :to="topic.to" /></LaList>
        </section>
      </template>
    </template>
  </SitePage>
</template>
