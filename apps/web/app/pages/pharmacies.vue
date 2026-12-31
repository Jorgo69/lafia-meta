<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 20:10
 @ Description: Annuaire des pharmacies : par commune ou par nom, appeler, y aller. On ne dit jamais laquelle est ouverte ou de garde.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 21:00 (écrans, lot E)
-->
<script setup lang="ts">
import { LIST_STEP } from '@lafia/ui/app/tokens/behavior';

const content = await useContent('pharmacies');
const directory = content.data;
const { waiting, failure, retry } = useContentState(content);
const texts = useWebTexts();
const query = ref('');
const commune = useCommune();
const limit = ref(LIST_STEP);

/** Communes de la liste, avec leur nombre de pharmacies. */
const communes = computed(() => {
  const counts = new Map<string, number>();
  for (const item of directory.value?.pharmacies ?? []) counts.set(item.commune, (counts.get(item.commune) ?? 0) + 1);

  return [...counts].map(([name, count]) => ({ value: name, label: name, hint: countText(count) }));
});
// La commune retenue pour les pompiers peut manquer ici : dans ce cas, on montre tout
const chosen = computed({ get: () => (communes.value.some((item) => item.value === commune.value) ? commune.value : null), set: (value) => { commune.value = value; } });
// Un nom cherché se trouve partout, même hors de la commune choisie
const found = computed(() => (directory.value?.pharmacies ?? []).filter((item) => (query.value.trim() ? matchesSearch(`${item.name} ${item.area} ${item.commune}`, query.value) : !chosen.value || item.commune === chosen.value)));
watch([query, chosen], () => { limit.value = LIST_STEP; });

/** « 1 pharmacie », « 12 pharmacies ». */
function countText(count: number): string {
  return count === 1 ? texts.value.onePharmacy : fillText(texts.value.pharmacyCount, { count });
}

useSeoMeta({ title: () => directory.value?.title, ogTitle: () => directory.value?.title, description: () => texts.value.pharmacySearch });
</script>

<template>
  <SitePage>
    <template #header>
      <LaHeader back="/" :title="directory?.title ?? ''" :illustration="directory?.illustration">
        <template #actions><SosButton /></template>
        <LaSearch v-model="query" :label="texts.pharmacySearch" :placeholder="texts.pharmacyPlaceholder" />
      </LaHeader>
    </template>
    <template v-if="directory">
      <div class="flex flex-col gap-inner">
        <LaField :label="texts.commune" bare><LaSelect v-model="chosen" :options="communes" :placeholder="texts.chooseCommune" /></LaField>
        <div v-if="chosen"><LaButton variant="ghost" size="sm" icon="undo-2" @click="chosen = null">{{ texts.allCommunes }}</LaButton></div>
      </div>
      <LaMessage tone="info" :title="directory.notice.title" :text="directory.notice.text" />
      <!-- À part du titre : une zone d'annonce posée dedans lui retirerait son nom -->
      <p role="status" class="sr-only">{{ countText(found.length) }}</p>
      <section v-if="found.length > 0" class="flex flex-col gap-inner">
        <h2 class="text-section font-bold">{{ countText(found.length) }}</h2>
        <ul role="list" class="grid gap-item desktop:grid-cols-2">
          <li v-for="item in found.slice(0, limit)" :key="`${item.commune}-${item.name}`" class="grid">
            <LaPlaceCard :name="item.name" :address="[item.area, item.commune].filter(Boolean).join(', ')" icon="pill" tint="green" :phones="item.phones" :map-to="item.mapTo" />
          </li>
        </ul>
        <LaButton v-if="found.length > limit" variant="secondary" block @click="limit += LIST_STEP">{{ texts.showMore }}</LaButton>
      </section>
      <LaEmpty v-else :title="fillText(texts.nothingFound, { query })" :text="texts.pharmacyMissing" />
      <LaSource v-bind="directory.source" />
    </template>
    <LaLoading v-else-if="waiting" kind="cards" />
    <LaError v-else-if="failure" :kind="failure" :retry="retry" />
  </SitePage>
</template>
