<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Textes repérés sur le site officiel : les garder pour les expliquer, ou les laisser.
-->
<script setup lang="ts">
import type { EntryRow, LawAlert } from '#shared/types/admin';

definePageMeta({ allow: 'laws' });
const { can } = useSession();
const ui = useUiTexts();
const { data, waiting, failure, retry, refresh } = useResource<LawAlert[]>('laws');
const state = ref<LawAlert['status'][]>(['new']);
const message = ref('');
const shown = computed(() => (data.value ?? []).filter((law) => state.value.length === 0 || state.value.includes(law.status)));
const states = computed(() => (['new', 'kept', 'ignored'] as const).map((value) => ({ value, label: SCREEN.laws.states[value], count: (data.value ?? []).filter((law) => law.status === value).length })));

/** Garde le texte : un brouillon s'ouvre, à réécrire en mots simples. */
async function decide(law: LawAlert, keep: boolean): Promise<void> {
  try {
    const { entry } = await callApi<{ entry: EntryRow | null }>(`laws/${law.id}`, { method: 'POST', body: { keep } });
    if (entry && can('edit')) await navigateTo(`/contenus/law/${entry.id}`);
    else await refresh();
  } catch (error) {
    message.value = (error as ApiRefusal).message;
    throw error;
  }
}
</script>

<template>
  <AdminPage :title="SCREEN.menu.laws" :name="SCREEN.name" :waiting="waiting" :failure="failure" :retry="retry">
    <p>{{ SCREEN.laws.help }}</p>
    <LaFilterChips v-model="state" :label="SCREEN.entries.status" :options="states" />
    <LaEmpty v-if="shown.length === 0" :title="SCREEN.laws.none" :text="SCREEN.laws.noneHint" :level="2" />
    <div class="grid gap-item desktop:grid-cols-2">
      <LaCard v-for="law in shown" :key="law.id" :title="law.reference" :hint="law.title" icon="scale" :level="2">
        <template #badges><LaBadge :label="fillText(SCREEN.laws.found, { date: formatDay(law.foundAt.slice(0, 10), ui.dateLocale) })" /></template>
        <p><LaLink :to="law.url">{{ SCREEN.laws.read }}</LaLink></p>
        <div v-if="law.status === 'new'" class="mt-auto grid gap-near tablet:grid-cols-2">
          <LaActionButton :label="SCREEN.laws.keep" :done-label="SCREEN.laws.kept" icon="pencil" :fail-text="message" :action="() => decide(law, true)" />
          <LaActionButton :label="SCREEN.laws.ignore" :done-label="SCREEN.laws.ignored" variant="secondary" :fail-text="message" :action="() => decide(law, false)" />
        </div>
      </LaCard>
    </div>
  </AdminPage>
</template>
