<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:10
 @ Description: Catalogue de l'admin : tableau des fiches avec tri, choix, pages, chargement et liste vide ; états d'un contenu.
-->
<script setup lang="ts">
import { MessageTone } from '../../enums/MessageTone';
import { WorkStatus } from '../../enums/WorkStatus';
import { sortRows, type DataColumn, type SortState } from '../../utils/data-column';

interface Guide { id: string; title: string; topic: string; status: WorkStatus; updatedOn: string; views: number }

const { Draft, Review, Published, Stale } = WorkStatus;
/** Exemples : titres prévus au lancement, états et chiffres inventés. */
const GUIDES: Guide[] = ([
  ['La police m\'arrête sur la route', 'Police', Published, 1840], ['Je suis en garde à vue', 'Police', Published, 960], ['Porter plainte', 'Police', Review, 720], ['Violences à la maison', 'Famille', Published, 1310],
  ['Un enfant est en danger', 'Famille', Review, 410], ['Louer : avance et caution', 'Logement', Stale, 2205], ['Le propriétaire veut me chasser', 'Logement', Draft, 0], ['Acheter une parcelle', 'Terrain', Draft, 0],
  ['Mon salaire n\'est pas payé', 'Travail', Published, 1502], ['On me licencie', 'Travail', Draft, 0], ['Enceinte au travail', 'Travail', Review, 95], ['Arnaque Mobile Money', 'Argent', Published, 3120],
] as const).map(([title, topic, status, views], index) => ({ id: `fiche-${index + 1}`, title, topic, status, views, updatedOn: `2026-12-${String(30 - index * 2).padStart(2, '0')}` }));

const texts = useAdminTexts();
const ui = useUiTexts();
const { push } = useToast();
const COLUMNS: DataColumn<Guide>[] = [
  { key: 'title', label: 'Fiche', value: (row) => row.title, sortable: true },
  { key: 'topic', label: 'Rubrique', value: (row) => row.topic, sortable: true },
  { key: 'status', label: 'État', value: (row) => texts.value.status[row.status] },
  { key: 'updated', label: 'Modifiée le', value: (row) => row.updatedOn, sortable: true },
  { key: 'views', label: 'Lectures', value: (row) => row.views, sortable: true, numeric: true },
];
const SIZE = 5;
const VIEWS = [{ value: 'rows', label: 'Rempli' }, { value: 'loading', label: 'En chargement' }, { value: 'empty', label: 'Vide' }] as const;
const view = ref<(typeof VIEWS)[number]['value']>('rows');
const sort = ref<SortState | null>(null);
const selected = ref<string[]>([]);
const page = ref(1);
const rows = computed(() => (view.value === 'empty' ? [] : sortRows(GUIDES, COLUMNS, sort.value).slice((page.value - 1) * SIZE, page.value * SIZE)));
// Un nouveau tri se lit depuis le début
watch(sort, () => { page.value = 1; });

/** Action groupée simulée. */
function sendAll(): void {
  push({ tone: MessageTone.Success, title: `Envoi en relecture : ${selected.value.length}.` });
  selected.value = [];
}
</script>

<template>
  <DsSection id="tableaux" title="Tableaux" hint="Grand écran : un vrai tableau. Téléphone : une carte par ligne. Toute la ligne se touche.">
    <div class="flex flex-col gap-inner" data-demo="table">
      <LaSegmented v-model="view" label="État du tableau" :options="VIEWS" />
      <LaTable v-model:sort="sort" v-model:selected="selected" caption="Fiches" :columns="COLUMNS" :rows="rows" :row-key="(row) => row.id" :row-to="() => '/essai/citoyen/route'" selectable :loading="view === 'loading'">
        <template #cell-status="{ row }"><LaStatusBadge :status="row.status" /></template>
        <template #cell-updated="{ row }">{{ formatDay(row.updatedOn, ui.dateLocale) }}</template>
        <template #bulk><LaButton size="sm" variant="secondary" icon="send" @click="sendAll">Envoyer en relecture</LaButton></template>
        <template #empty><LaEmpty title="Aucune fiche ici" text="Change les filtres, ou écris une première fiche." :level="3" /></template>
      </LaTable>
      <LaPagination v-if="view === 'rows'" v-model="page" :total="GUIDES.length" :size="SIZE" />
    </div>
    <div>
      <h3 class="mb-inner text-section font-bold">Où en est un contenu</h3>
      <div class="flex flex-wrap gap-near"><LaStatusBadge v-for="status in WorkStatus" :key="status" :status="status" /></div>
    </div>
  </DsSection>
</template>
