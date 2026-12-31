<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 20:10
 @ Description: Codes USSD du réseau choisi. Un appui les écrit dans le téléphone ; on valide soi-même.
-->
<script setup lang="ts">
const content = await useContent('ussd');
const ussd = content.data;
const { waiting, failure, retry } = useContentState(content);
const site = await useSite();
const texts = useWebTexts();
const kept = useNetwork();
const network = computed(() => ussd.value?.networks.find((item) => item.value === kept.value) ?? ussd.value?.networks[0]);
const chosen = computed({ get: () => network.value?.value ?? '', set: (value) => { kept.value = value; } });
const unchecked = computed(() => network.value?.groups.some((group) => group.codes.some((item) => !item.checkedOn)));
// Le nom du menu tient le titre pendant le chargement
const title = computed(() => ussd.value?.title ?? site.value.menu.find((entry) => entry.to === '/ussd')?.label ?? '');

useSeoMeta({ title, ogTitle: title, description: () => texts.value.ussdHint });
</script>

<template>
  <SitePage>
    <template #header>
      <LaHeader back="/" :title="title" :illustration="ussd?.illustration"><template #actions><SosButton /></template></LaHeader>
    </template>
    <template v-if="ussd && network">
      <LaField :label="texts.network" :help="texts.ussdHint" bare group><LaSegmented v-model="chosen" :label="texts.network" :options="ussd.networks" /></LaField>
      <LaMessage v-if="unchecked" tone="warning" :title="texts.codesUnconfirmed" />
      <div class="grid items-start gap-group desktop:grid-cols-2">
        <section v-for="group in network.groups" :key="`${network.value}-${group.title}`" class="flex flex-col gap-inner">
          <h2 class="text-section font-bold">{{ group.title }}</h2>
          <LaList :label="group.title"><LaCallRow v-for="item in group.codes" :key="item.code" :number="item.code" :dial="item.dial" :label="item.label" :hint="item.hint" /></LaList>
        </section>
        <LaNote kind="danger" :title="ussd.warning.title"><p>{{ ussd.warning.text }}</p></LaNote>
        <LaSource v-bind="ussd.source" />
      </div>
    </template>
    <LaLoading v-else-if="waiting" />
    <LaError v-else-if="failure" :kind="failure" :retry="retry" />
  </SitePage>
</template>
