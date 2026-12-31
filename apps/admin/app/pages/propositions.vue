<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 21:45
 @ Description: Propositions des visiteurs : l'équipe accepte, corrige ou refuse.
-->
<script setup lang="ts">
import type { EntryRow, Proposal } from '#shared/types/admin';

const { data, waiting, failure, retry, refresh } = useResource<Proposal[]>('proposals');
const languages = useResource<EntryRow[]>('entries', { type: 'language' });
const STATES = ['new', 'shown', 'accepted', 'refused'] as const;
const state = ref<Proposal['status'][]>(['new', 'shown']);
const shown = computed(() => (data.value ?? []).filter((item) => state.value.length === 0 || state.value.includes(item.status)));
const states = computed(() => STATES.map((value) => ({ value, label: SCREEN.proposals.states[value], count: (data.value ?? []).filter((item) => item.status === value).length })));
const nameOf = (code: string): string => String(languages.data.value?.find((row) => row.slug === code)?.data.label ?? code);
</script>

<template>
  <AdminPage :title="SCREEN.proposals.title" :name="SCREEN.name" back="/" :waiting="waiting" :failure="failure" :retry="retry">
    <p>{{ SCREEN.proposals.help }}</p>
    <LaFilterChips v-model="state" :label="SCREEN.entries.status" :options="states" />
    <LaEmpty v-if="shown.length === 0" :title="SCREEN.proposals.none" :text="SCREEN.proposals.noneHint" :level="2" />
    <div class="grid gap-item desktop:grid-cols-2">
      <ProposalCard v-for="item in shown" :key="`${item.id}.${item.status}`" :item="item" :language="nameOf(item.language)" @decided="refresh" />
    </div>
  </AdminPage>
</template>
