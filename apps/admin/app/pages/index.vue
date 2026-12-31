<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Accueil de l'admin : ce qui attend quelqu'un.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import type { Overview } from '#shared/types/admin';

const { user, can } = useSession();
const { types } = await useSchema();
const { data, waiting, failure, retry } = useResource<Overview>('overview');
/** Réglages du site : cachés à qui n'a pas le droit de les changer. */
const known = (list: Overview['waiting']) => list.filter((item) => types.some((type) => type.type === item.type));
const drafts = computed(() => known(data.value?.waiting ?? []));
const nothing = computed(() => data.value && drafts.value.length + data.value.unconfirmed.length + data.value.laws + data.value.proposals === 0);
</script>

<template>
  <AdminPage :title="fillText(SCREEN.home.title, { name: user?.name ?? '' })" :name="SCREEN.name" :waiting="waiting" :failure="failure" :retry="retry">
    <LaEmpty v-if="nothing" :title="SCREEN.home.nothing" :level="2" />
    <LaList v-if="data?.laws && can('laws')" :label="SCREEN.menu.laws">
      <LaRow :title="SCREEN.home.laws" :hint="SCREEN.home.lawsHint" icon="scale" to="/lois"><LaBadge :label="String(data.laws)" tone="info" /></LaRow>
    </LaList>
    <LaList v-if="data?.proposals" :label="SCREEN.proposals.title">
      <LaRow :title="SCREEN.home.proposals" :hint="SCREEN.home.proposalsHint" icon="users" tint="yellow" to="/propositions"><LaBadge :label="String(data.proposals)" tone="info" /></LaRow>
    </LaList>
    <section v-if="drafts.length > 0" class="flex flex-col gap-inner">
      <h2 class="text-section font-bold">{{ SCREEN.home.drafts }}</h2>
      <LaList :label="SCREEN.home.drafts">
        <LaRow v-for="item in drafts" :key="item.type" :title="item.label" icon="pencil" :to="`/contenus/${item.type}?etat=attente`"><LaBadge :label="String(item.count)" tone="info" /></LaRow>
      </LaList>
    </section>
    <section v-if="data && data.unconfirmed.length > 0" class="flex flex-col gap-inner">
      <h2 class="text-section font-bold">{{ SCREEN.home.unconfirmed }}</h2>
      <p>{{ SCREEN.home.unconfirmedHint }}</p>
      <LaList :label="SCREEN.home.unconfirmed">
        <LaRow v-for="item in data.unconfirmed" :key="item.type" :title="item.label" icon="clock" tint="yellow" :to="`/contenus/${item.type}?etat=confirmer`"><LaBadge :label="fillText(SCREEN.home.of, { count: item.count, total: item.total })" tone="warning" /></LaRow>
      </LaList>
    </section>
    <section v-if="data && data.languages.length > 0" class="flex flex-col gap-inner">
      <h2 class="text-section font-bold">{{ SCREEN.menu.translations }}</h2>
      <LaProgress v-for="language in data.languages" :key="language.code" :label="language.label" :value="language.valid" :max="language.total" />
    </section>
  </AdminPage>
</template>
