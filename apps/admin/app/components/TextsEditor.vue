<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Boutons et messages du site : cherche une phrase, change-la. Vide, la phrase d'origine revient.
-->
<script setup lang="ts">
import { matchesSearch } from '@lafia/ui/app/utils/search-text';
import type { EntryData } from '#shared/types/admin';

defineProps<{ errors: Readonly<Record<string, string>> }>();
const model = defineModel<EntryData>({ required: true });

const SIZE = 10;
const { texts } = await useSchema();
const query = ref('');
const page = ref(1);
const changedOnly = ref(false);

/** Texte remplacé, ou vide. */
const written = (family: string, name: string): string => (model.value[family] as Record<string, string> | undefined)?.[name] ?? '';
const rows = computed(() => Object.entries(texts).flatMap(([family, list]) => Object.entries(list).map(([name, original]) => ({ family, name, original }))));
const found = computed(() => rows.value.filter((row) => {
  const text = written(row.family, row.name);

  return (!changedOnly.value || text !== '') && matchesSearch(`${row.original} ${text}`, query.value);
}));
const shown = computed(() => found.value.slice((page.value - 1) * SIZE, page.value * SIZE));
// Une autre recherche se lit depuis le début
watch([query, changedOnly], () => { page.value = 1; });

/** Garde le changement ; un texte vidé disparaît, l'original reprend sa place. */
function write(family: string, name: string, text: string): void {
  const rest = Object.fromEntries(Object.entries((model.value[family] ?? {}) as Record<string, string>).filter(([key]) => key !== name));
  model.value = { ...model.value, [family]: text === '' ? rest : { ...rest, [name]: text } };
}
</script>

<template>
  <div class="flex flex-col gap-stack">
    <div class="grid items-end gap-inner tablet:grid-cols-2">
      <LaField :label="SCREEN.texts.search" bare><LaInput v-model="query" icon="search" clearable /></LaField>
      <LaSwitch v-model="changedOnly" :label="SCREEN.texts.changedOnly" />
    </div>
    <LaEmpty v-if="shown.length === 0" :title="SCREEN.texts.none" :level="2" />
    <LaField v-for="row in shown" :key="`${row.family}.${row.name}`" :label="row.original" :error="errors[`${row.family}.${row.name}`]" optional>
      <LaTextarea :model-value="written(row.family, row.name)" :placeholder="row.original" @update:model-value="write(row.family, row.name, $event)" />
    </LaField>
    <LaPagination v-if="found.length > SIZE" v-model="page" :total="found.length" :size="SIZE" />
  </div>
</template>
