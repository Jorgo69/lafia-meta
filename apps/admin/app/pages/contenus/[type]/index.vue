<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Éléments d'une nature : chercher, filtrer, confirmer plusieurs à la fois, changer l'ordre. Un élément unique ouvre directement son éditeur.
-->
<script setup lang="ts">
import { sortRows, type SortState } from '@lafia/ui/app/utils/data-column';
import { matchesSearch } from '@lafia/ui/app/utils/search-text';
import type { EntryRow } from '#shared/types/admin';

const SIZE = 20;
const route = useRoute();
const { can } = useSession();
const { typeOf } = await useSchema();
const type = typeOf(String(route.params.type));
const { data, waiting, failure, retry, refresh } = useResource<EntryRow[]>('entries', { type: type.type });
watch(data, (rows) => { if (type.single && rows?.[0]) void navigateTo(`/contenus/${type.type}/${rows[0].id}`, { replace: true }); }, { immediate: true });

const { nameOf } = useReferences(() => type.fields);
const { success, error } = useToast();
const ui = useUiTexts();
const columns = computed(() => entryColumns(type, nameOf));
const query = ref('');
const state = ref<string[]>([route.query.etat].flatMap((value) => (typeof value === 'string' ? [value] : [])));
const sort = ref<SortState | null>(null);
const selected = ref<string[]>([]);
const page = ref(1);
const ordering = ref(false);

/** Filtres proposés, et ce qu'ils gardent. */
const FILTERS: Record<string, (row: EntryRow) => boolean> = {
  confirmer: (row) => row.checkedOn === '' && row.status === 'published',
  attente: (row) => row.status === 'draft' || row.status === 'changed',
  publie: (row) => row.status === 'published',
  retire: (row) => row.status === 'archived',
};
const filters = computed(() => Object.entries(FILTERS).filter(([name]) => name !== 'confirmer' || type.confirmed)
  .map(([value, keeps]) => ({ value, label: SCREEN.entries.filters[value as keyof typeof SCREEN.entries.filters], count: (data.value ?? []).filter(keeps).length })));

const found = computed(() => sortRows((data.value ?? []).filter((row) => state.value.every((name) => FILTERS[name]?.(row) ?? true) && matchesSearch(columns.value.map((column) => column.value(row)).join(' '), query.value)), columns.value, sort.value));
const shown = computed(() => found.value.slice((page.value - 1) * SIZE, page.value * SIZE));
watch([query, state, sort], () => { page.value = 1; });

/** Confirme ce qui est choisi, ou retire la confirmation. */
async function confirm(confirmed: boolean): Promise<void> {
  try {
    const { count } = await callApi<{ count: number }>('entries/confirm', { method: 'POST', body: { editions: Object.fromEntries((data.value ?? []).filter((row) => selected.value.includes(row.id)).map((row) => [row.id, row.edition])), confirmed } });
    success(fillText(confirmed ? SCREEN.confirm.many : SCREEN.confirm.manyUndone, { count }));
    selected.value = [];
    await refresh();
  } catch (refused) {
    error((refused as ApiRefusal).message);
  }
}

/** Fin du changement d'ordre, gardé ou non. */
async function leaveOrder(): Promise<void> {
  await refresh();
  ordering.value = false;
}
</script>

<template>
  <AdminPage :title="type.label" :name="type.group" back="/contenus" :waiting="waiting || type.single" :failure="failure" :retry="retry">
    <EntryOrder v-if="ordering && data" :type="type" :rows="data" @done="leaveOrder" />
    <template v-else>
      <p v-if="type.help">{{ type.help }}</p>
      <div class="flex flex-col gap-inner">
        <LaField :label="SCREEN.entries.search" bare><LaInput v-model="query" icon="search" clearable /></LaField>
        <LaFilterChips v-model="state" :label="SCREEN.entries.status" :options="filters" />
      </div>
      <LaTable v-model:sort="sort" v-model:selected="selected" :caption="type.label" :columns="columns" :rows="shown" :row-key="(row) => row.id" :row-to="(row) => `/contenus/${type.type}/${row.id}`" :selectable="type.confirmed && can('confirm')">
        <template #cell-status="{ row }"><LaStatusBadge :status="STATUS[row.status]" /></template>
        <template #cell-checked="{ row }"><LaBadge :label="row.checkedOn ? formatDay(row.checkedOn, ui.dateLocale) : SCREEN.confirm.waiting" :tone="row.checkedOn ? 'success' : 'warning'" /></template>
        <template #bulk>
          <LaButton size="sm" icon="check" @click="confirm(true)">{{ SCREEN.confirm.action }}</LaButton>
          <LaButton size="sm" variant="secondary" icon="undo-2" @click="confirm(false)">{{ SCREEN.confirm.undo }}</LaButton>
        </template>
      </LaTable>
      <LaPagination v-if="found.length > SIZE" v-model="page" :total="found.length" :size="SIZE" />
      <div class="grid gap-near tablet:grid-cols-2">
        <LaButton v-if="can('edit')" icon="plus" block :to="`/contenus/${type.type}/${NEW_ENTRY}`">{{ SCREEN.entries.add }}</LaButton>
        <LaButton v-if="can('publish') && (data?.length ?? 0) > 1" variant="secondary" icon="arrow-up-down" block @click="ordering = true">{{ SCREEN.order.open }}</LaButton>
      </div>
    </template>
  </AdminPage>
</template>
