<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:55
 @ Description: Tous les numéros d'urgence, un appui pour appeler, et quoi dire au téléphone. Aucune donnée à attendre : tout est embarqué.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
const site = await useSite();
const texts = useWebTexts();
const emergency = computed(() => site.value.emergency);

useSeoMeta({
  title: () => emergency.value.title, ogTitle: () => emergency.value.title,
  description: () => emergency.value.numbers.map((item) => `${item.label} ${item.number}`).join(', '),
});
</script>

<template>
  <SitePage>
    <template #header>
      <LaHeader back="/" :title="emergency.title" illustration="health"><template #actions><SiteLanguage /></template></LaHeader>
    </template>
    <template #aside><EmergencyNumbers :all="false" /></template>

    <FireStations />
    <div class="grid items-start gap-group desktop:grid-cols-2">
      <section v-for="group in emergency.groups" :key="group.title" class="flex flex-col gap-inner">
        <h2 class="text-section font-bold">{{ group.title }}</h2>
        <LaList :label="group.title"><LaCallRow v-for="item in group.numbers" :key="item.number" v-bind="item" /></LaList>
      </section>
      <section class="flex flex-col gap-inner">
        <h2 class="text-section font-bold">{{ emergency.call.title }}</h2>
        <LaSteps :steps="emergency.call.steps" />
        <LaOriginal v-if="emergency.call.original.length > 0" :label="texts.inFrench"><LaSteps :steps="emergency.call.original" /></LaOriginal>
      </section>
      <LaSource v-bind="emergency.source" />
    </div>
  </SitePage>
</template>
