<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 21:00
 @ Description: Fiches gardées dans ce téléphone : les ouvrir, les retirer.
-->
<script setup lang="ts">
const content = await useContent('search');
const entries = content.data;
const { failure, retry } = useContentState(content);
const texts = useWebTexts();
const { paths, ready, keep } = useKeptGuides();
/** Une fiche retirée du site disparaît de la liste sans erreur. */
const guides = computed(() => paths.value.flatMap((path) => (entries.value ?? []).filter((entry) => entry.value === path)));

useSeoMeta({ title: () => texts.value.keptTitle, robots: 'noindex' });
</script>

<template>
  <SitePage>
    <template #header><LaHeader back="/plus" :title="texts.keptTitle"><template #actions><SosButton /></template></LaHeader></template>
    <LaError v-if="failure" :kind="failure" :retry="retry" />
    <LaLoading v-else-if="!ready || !entries" />
    <template v-else-if="guides.length > 0">
      <p class="text-support text-muted">{{ texts.keptPrivate }}</p>
      <ul role="list" class="grid gap-item desktop:grid-cols-2">
        <li v-for="guide in guides" :key="guide.value" class="grid">
          <LaCard :title="guide.label" :hint="guide.hint" :icon="guide.icon" :to="guide.value" :level="2">
            <template #actions><LaButton variant="secondary" size="sm" icon="x" @click="keep(guide.value, false)">{{ texts.unkeep }}<span class="sr-only"> {{ guide.label }}</span></LaButton></template>
          </LaCard>
        </li>
      </ul>
    </template>
    <LaEmpty v-else :title="texts.keptNone" :text="texts.keptHow">
      <template #actions><LaButton to="/citoyen" icon="scale" block>{{ texts.seeGuides }}</LaButton></template>
    </LaEmpty>
  </SitePage>
</template>
