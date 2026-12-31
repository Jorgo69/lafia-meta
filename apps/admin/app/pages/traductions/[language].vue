<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Textes d'une langue : l'original à côté de la traduction, les plus vus d'abord.
-->
<script setup lang="ts">
import { matchesSearch } from '@lafia/ui/app/utils/search-text';
import type { EntryRow, TextStatus, TextToTranslate } from '#shared/types/admin';

definePageMeta({ allow: 'translate' });
const SIZE = 10;
/** Ce que les visiteurs voient en premier passe devant. */
const FIRST = ['home', 'settings', 'emergency', 'emergency-number', 'emergency-group', 'topic', 'texts', 'guide'];

const code = String(useRoute().params.language);
const { types } = await useSchema();
const languages = useResource<EntryRow[]>('entries', { type: 'language' });
const { data, waiting, failure, retry } = useResource<TextToTranslate[]>('texts', { language: code });

const language = computed(() => languages.data.value?.find((row) => row.slug === code));
const label = computed(() => String(language.value?.data.label ?? code));
const letters = computed(() => (language.value?.data.letters ?? []) as string[]);

const query = ref('');
const state = ref<TextStatus[]>([]);
const type = ref<string | null>('');
const page = ref(1);
const rank = (item: TextToTranslate): number => (FIRST.includes(item.type) ? FIRST.indexOf(item.type) : FIRST.length);
const all = computed(() => [...data.value ?? []].sort((one, other) => rank(one) - rank(other)));
const found = computed(() => all.value.filter((item) => (state.value.length === 0 || state.value.includes(item.status)) && (!type.value || item.type === type.value) && matchesSearch(`${item.label} ${item.source} ${item.text}`, query.value)));
const shown = computed(() => found.value.slice((page.value - 1) * SIZE, page.value * SIZE));
watch([query, state, type], () => { page.value = 1; });
// Une nouvelle page se lit depuis le haut
watch(page, () => { window.scrollTo({ top: 0 }); });

const STATES: TextStatus[] = ['missing', 'stale', 'draft', 'valid'];
const states = computed(() => STATES.map((value) => ({ value, label: SCREEN.translations.states[value], count: all.value.filter((item) => item.status === value).length })));
const kinds = computed(() => [{ value: '', label: SCREEN.translations.everything }, ...types.filter((item) => all.value.some((text) => text.type === item.type)).map((item) => ({ value: item.type, label: item.label }))]);
</script>

<template>
  <AdminPage :title="label" :name="SCREEN.menu.translations" back="/traductions" :waiting="waiting" :failure="failure" :retry="retry">
    <p>{{ SCREEN.translations.help }}</p>
    <div class="flex flex-col gap-inner">
      <div class="grid gap-inner tablet:grid-cols-2">
        <LaField :label="SCREEN.translations.search" bare><LaInput v-model="query" icon="search" clearable /></LaField>
        <LaField :label="SCREEN.translations.where" bare><LaSelect v-model="type" :options="kinds" /></LaField>
      </div>
      <LaFilterChips v-model="state" :label="SCREEN.entries.status" :options="states" />
    </div>
    <LaEmpty v-if="shown.length === 0" :title="SCREEN.translations.none" :level="2" />
    <TranslationCard v-for="item in shown" :key="`${item.entryId}.${item.path}`" :item="item" :language="label" :code="code" :letters="letters" />
    <LaPagination v-if="found.length > SIZE" v-model="page" :total="found.length" :size="SIZE" />
  </AdminPage>
</template>
