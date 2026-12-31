<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 18:20
 @ Description: Pompiers de sa commune : on la choisit une fois, le téléphone la retient, et les numéros de chaque réseau s'affichent.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 20:10 (écrans, lot D)
-->
<script setup lang="ts">
const site = await useSite();
const texts = useWebTexts();
const fire = computed(() => site.value.emergency.fireStations);
// Gardée dans le téléphone : elle ne sert qu'à afficher les bons numéros
const commune = useCommune();
const options = computed(() => fire.value.stations.map((station) => ({ value: station.name, label: station.name, hint: station.department })));
const station = computed(() => fire.value.stations.find((item) => item.name === commune.value));
</script>

<template>
  <section class="flex flex-col gap-inner">
    <h2 class="text-section font-bold">{{ fire.title }}</h2>
    <LaField :label="texts.commune" :help="fire.hint" bare><LaSelect v-model="commune" :options="options" :placeholder="texts.chooseCommune" /></LaField>
    <LaList v-if="station" :label="station.name">
      <LaCallRow :number="station.mtn" :label="texts.mtn" /><LaCallRow :number="station.moov" :label="texts.moov" /><LaCallRow :number="station.celtiis" :label="texts.celtiis" />
    </LaList>
    <p class="text-support text-muted">{{ fire.source }}</p>
    <LaLink to="/urgences/pompiers">{{ texts.allStations }}</LaLink>
  </section>
</template>
