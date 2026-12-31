<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 18:20
 @ Description: Les pompiers de toutes les communes, avec un numéro par réseau. On cherche la sienne au fil de la frappe.
-->
<script setup lang="ts">
const site = await useSite();
const texts = useWebTexts();
const query = ref('');
const fire = computed(() => site.value.emergency.fireStations);
const shown = computed(() => fire.value.stations.filter((station) => matchesSearch(`${station.name} ${station.department}`, query.value)));

useSeoMeta({ title: () => fire.value.title, ogTitle: () => fire.value.title });
</script>

<template>
  <SitePage>
    <template #header>
      <LaHeader back="/urgences" :title="fire.title">
        <template #actions><SosButton /></template>
        <LaSearch v-model="query" :label="texts.stationSearch" :placeholder="texts.stationSearch" />
      </LaHeader>
    </template>

    <p class="text-support text-muted">{{ fire.source }}</p>
    <p role="status" class="sr-only">{{ fillText(texts.results, { count: shown.length }) }}</p>
    <ul v-if="shown.length > 0" role="list" class="grid items-start gap-item desktop:grid-cols-2">
      <li v-for="station in shown" :key="station.name">
        <LaDisclosure :title="station.name">
          <p class="text-support text-muted">{{ station.department }}</p>
          <LaList :label="station.name"><LaCallRow :number="station.mtn" :label="texts.mtn" /><LaCallRow :number="station.moov" :label="texts.moov" /><LaCallRow :number="station.celtiis" :label="texts.celtiis" /></LaList>
        </LaDisclosure>
      </li>
    </ul>
    <LaEmpty v-else :title="fillText(texts.nothingFound, { query })" />
  </SitePage>
</template>
