<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:10
 @ Description: Tableau de l'admin : tri, choix de lignes, chargement, rien à montrer. Au téléphone, chaque ligne devient une carte, jamais un tableau qui défile de côté.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts" generic="Row">
import { IconSize } from '../enums/IconSize';
import { nextSort, type DataColumn, type SortState } from '../utils/data-column';
import { SURFACE } from '../utils/surface-class';

const props = withDefaults(defineProps<{
  /** Ce que contient le tableau, pour les lecteurs d'écran. */
  caption: string;
  /** La première colonne nomme la ligne et porte son lien. */
  columns: readonly DataColumn<Row>[];
  rows: readonly Row[];
  rowKey: (row: Row) => string;
  rowTo?: ((row: Row) => string) | undefined;
  selectable?: boolean;
  loading?: boolean;
}>(), { rowTo: undefined, selectable: false, loading: false });

const sort = defineModel<SortState | null>('sort', { default: null });
const selected = defineModel<string[]>('selected', { default: () => [] });
defineSlots<{ [cell: `cell-${string}`]: (scope: { row: Row }) => unknown; bulk?: () => unknown; empty?: () => unknown }>();

const texts = useAdminTexts();
const keys = computed(() => props.rows.map(props.rowKey));
const allChosen = computed(() => keys.value.length > 0 && keys.value.every((key) => selected.value.includes(key)));
const someChosen = computed(() => !allChosen.value && keys.value.some((key) => selected.value.includes(key)));
const name = (row: Row): string => String(props.columns[0]?.value(row) ?? '');
const others = computed(() => props.columns.slice(1));

/** Choisit ou retire une ligne. */
function toggle(key: string, chosen: boolean): void {
  selected.value = chosen ? [...selected.value, key] : selected.value.filter((item) => item !== key);
}

/** Choisit ou retire toute la page, sans toucher aux lignes choisies ailleurs. */
function toggleAll(chosen: boolean): void {
  const elsewhere = selected.value.filter((key) => !keys.value.includes(key));
  selected.value = chosen ? [...elsewhere, ...keys.value] : elsewhere;
}

/** Sens du tri d'une colonne, dit aux lecteurs d'écran. */
function direction(column: DataColumn<Row>): 'ascending' | 'descending' | 'none' | undefined {
  if (!column.sortable) return undefined;
  if (sort.value?.key !== column.key) return 'none';

  return sort.value.descending ? 'descending' : 'ascending';
}

const SORT_ICONS = { ascending: 'arrow-up', descending: 'arrow-down', none: 'arrow-up-down' } as const;

/** Toute la ligne se touche ; un bouton, une case ou un lien garde son action. */
function openRow(row: Row, event: MouseEvent): void {
  if (!props.rowTo || (event.target as Element).closest('a, button, label')) return;
  void navigateTo(props.rowTo(row));
}
</script>

<template>
  <div class="flex flex-col gap-item">
    <div v-if="selectable && selected.length > 0" role="status" class="stroke-sun flex flex-wrap items-center gap-near rounded-lg bg-soft py-near pe-inner ps-near text-on-soft">
      <LaIconButton icon="x" size="sm" :label="texts.clearSelection" @click="selected = []" />
      <p class="me-auto font-bold">{{ fillText(texts.selected, { count: selected.length }) }}</p>
      <slot name="bulk" />
    </div>

    <LaLoading v-if="loading" />
    <slot v-else-if="rows.length === 0" name="empty"><LaEmpty :title="texts.emptyTable" /></slot>

    <template v-else>
      <!-- Grand écran. Les deux formes existent dans la page, le CSS montre la bonne -->
      <div class="hidden overflow-hidden desktop:block" :class="SURFACE">
        <table class="w-full border-collapse text-start">
          <caption class="sr-only">{{ caption }}</caption>
          <thead class="border-b border-line text-support">
            <tr>
              <td v-if="selectable" class="w-square ps-near"><LaCheckbox :model-value="allChosen" :partial="someChosen" :label="texts.selectAll" hide-label @update:model-value="toggleAll" /></td>
              <th v-for="column in columns" :key="column.key" scope="col" :aria-sort="direction(column)" class="px-inner py-near font-bold" :class="{ 'text-end': column.numeric }">
                <button v-if="column.sortable" type="button" class="inline-flex min-h-touch items-center gap-near rounded-md font-bold outline-focus hov:underline foc:outline-halo foc:outline-solid" @click="sort = nextSort(sort, column.key)">
                  {{ column.label }}<LaIcon :name="SORT_ICONS[direction(column) ?? 'none']" :size="IconSize.Small" />
                </button>
                <template v-else>{{ column.label }}</template>
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-line">
            <tr v-for="row in rows" :key="rowKey(row)" class="transition-colors duration-fast" :class="{ 'cursor-pointer hov:bg-sunken': rowTo, 'bg-soft text-on-soft': selected.includes(rowKey(row)) }" @click="openRow(row, $event)">
              <td v-if="selectable" class="ps-near"><LaCheckbox :model-value="selected.includes(rowKey(row))" :label="fillText(texts.selectRow, { name: name(row) })" hide-label @update:model-value="toggle(rowKey(row), $event)" /></td>
              <td v-for="(column, index) in columns" :key="column.key" class="h-control px-inner py-near" :class="{ 'text-end tabular-nums': column.numeric, 'font-bold': index === 0 }">
                <slot :name="`cell-${column.key}`" :row="row">
                  <LaAnchor v-if="index === 0 && rowTo" :to="rowTo(row)" class="rounded-sm outline-focus hov:underline foc:outline-halo foc:outline-solid">{{ column.value(row) }}</LaAnchor>
                  <template v-else>{{ column.value(row) }}</template>
                </slot>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Téléphone et tablette -->
      <div class="flex flex-col gap-item desktop:hidden">
        <div class="flex flex-wrap gap-near">
          <button v-for="column in columns.filter((item) => item.sortable)" :key="column.key" type="button" :aria-label="fillText(texts.sortBy, { name: column.label })" :aria-pressed="sort?.key === column.key" :data-state="sort?.key === column.key ? 'checked' : undefined" :class="cn(CHIP, 'rounded-full')" @click="sort = nextSort(sort, column.key)">
            {{ column.label }}<LaIcon :name="SORT_ICONS[direction(column) ?? 'none']" :size="IconSize.Small" />
          </button>
        </div>
        <ul role="list" :aria-label="caption" class="divide-y divide-line overflow-hidden" :class="SURFACE">
          <li v-for="row in rows" :key="rowKey(row)" class="flex items-start gap-near py-near pe-inner" :class="[selectable ? 'ps-near' : 'ps-inner', { 'bg-soft text-on-soft': selected.includes(rowKey(row)) }]" @click="openRow(row, $event)">
            <LaCheckbox v-if="selectable" :model-value="selected.includes(rowKey(row))" :label="fillText(texts.selectRow, { name: name(row) })" hide-label @update:model-value="toggle(rowKey(row), $event)" />
            <div class="min-w-0 flex-1">
              <LaAnchor v-if="rowTo" :to="rowTo(row)" class="flex min-h-square items-center py-near font-bold outline-focus foc:outline-halo foc:outline-solid">{{ name(row) }}</LaAnchor>
              <p v-else class="flex min-h-square items-center py-near font-bold">{{ name(row) }}</p>
              <dl class="flex flex-col gap-near pb-near text-support">
                <div v-for="column in others" :key="column.key" class="flex flex-wrap items-center justify-between gap-near">
                  <dt>{{ column.label }}</dt>
                  <dd class="text-end font-bold"><slot :name="`cell-${column.key}`" :row="row">{{ column.value(row) }}</slot></dd>
                </div>
              </dl>
            </div>
          </li>
        </ul>
      </div>
    </template>
  </div>
</template>
