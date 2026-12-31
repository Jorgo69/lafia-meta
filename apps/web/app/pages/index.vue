<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:30
 @ Description: Accueil : chercher, appeler les secours, trouver ses droits par situation, les services du quotidien.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 18:20 (écrans, lot C)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 19:36 (lot F)
-->
<script setup lang="ts">
const [site, content, { data: entries }] = await Promise.all([useSite(), useContent('home'), useContent('search')]);
const home = content.data;
const { waiting, failure, retry } = useContentState(content);
const query = useSearchQuery();
const texts = useWebTexts();

// Un nouveau passage à l'accueil commence une nouvelle recherche
query.value = '';
useSeoMeta({
  title: () => home.value?.seo.title ?? site.value.name, ogTitle: () => home.value?.seo.title ?? site.value.name,
  description: () => home.value?.seo.description, ogDescription: () => home.value?.seo.description,
  ogType: 'website', ogSiteName: () => site.value.name,
});
</script>

<template>
  <SitePage>
    <template #header>
      <LaHeader :name="site.name" :title="home?.title ?? ''" :illustration="home?.illustration">
        <template #actions><SiteLanguage /></template>
        <LaSearch v-if="home" v-model="query" :label="home.title" :placeholder="home.searchPlaceholder" :options="entries ?? []" @pick="navigateTo($event)" @search="navigateTo('/recherche')" />
      </LaHeader>
    </template>
    <template #aside><EmergencyNumbers /></template>

    <template v-if="home">
      <section class="flex flex-col gap-inner">
        <h2 class="text-section font-bold">{{ home.topicsTitle }}</h2>
        <div class="grid grid-cols-2 gap-item desktop:grid-cols-3 desktop:gap-stack"><LaTopicCard v-for="topic in home.topics" :key="topic.to" v-bind="topic" /></div>
      </section>
      <section class="flex flex-col gap-inner">
        <h2 class="text-section font-bold">{{ home.servicesTitle }}</h2>
        <LaList><LaRow v-for="service in home.services" :key="service.to" v-bind="service" /></LaList>
      </section>
      <InstallApp />
    </template>
    <LaLoading v-else-if="waiting" kind="cards" />
    <LaError v-else-if="failure" :kind="failure" :retry="retry">
      <template #actions><LaButton to="/urgences" variant="secondary" block>{{ texts.allNumbers }}</LaButton></template>
    </LaError>
  </SitePage>
</template>
