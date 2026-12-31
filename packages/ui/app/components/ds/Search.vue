<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Catalogue : la recherche de l'accueil avec ses propositions, puis des filtres qui agissent sur une vraie liste.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
-->
<script setup lang="ts">
import type { ChoiceOption } from '../../utils/choice-option';

/** Fiches d'exemple, tirées de la liste des vingt premières. */
const SHEETS = [
  { value: '1', label: 'La police m\'arrête sur la route', hint: 'Police', icon: 'shield' },
  { value: '3', label: 'Un agent me demande de l\'argent', hint: 'Police', icon: 'shield' },
  { value: '10', label: 'Loyer, avance et caution', hint: 'Location', icon: 'key-round' },
  { value: '11', label: 'Mon propriétaire veut me chasser', hint: 'Location', icon: 'key-round' },
  { value: '12', label: 'Acheter une parcelle', hint: 'Terrain', icon: 'map' },
  { value: '14', label: 'Mon salaire n\'est pas payé', hint: 'Travail', icon: 'wallet' },
  { value: '17', label: 'Arnaque Mobile Money', hint: 'Arnaque', icon: 'message-square-warning' },
] as const satisfies readonly ChoiceOption[];
const THEMES = [...new Set(SHEETS.map((sheet) => sheet.hint))].map((theme) => ({ value: theme as string, label: theme, count: SHEETS.filter((sheet) => sheet.hint === theme).length }));
const LENGTHS = [{ value: 'short', label: 'Moins de 2 minutes' }, { value: 'audio', label: 'À écouter', icon: 'volume-2' }] as const;

const query = ref('');
const result = ref('');
const listening = ref(false);
const themes = ref<string[]>([]);
const extras = ref<string[]>([]);
const visible = computed(() => SHEETS.filter((sheet) => themes.value.length === 0 || themes.value.includes(sheet.hint)));
const active = computed(() => themes.value.length + extras.value.length);

/** Écoute simulée : la vraie reconnaissance de la voix viendra avec l'accueil. */
function listen(): void {
  listening.value = !listening.value;
  if (!listening.value) return;
  setTimeout(() => {
    if (!listening.value) return;
    listening.value = false;
    query.value = 'loyer';
  }, 1800);
}

/** Retire tous les filtres. */
function clear(): void {
  themes.value = [];
  extras.value = [];
}
</script>

<template>
  <DsSection id="recherche" title="Recherche et filtres" hint="« proprietaire » trouve « propriétaire », et « d » trouve « ɖ » : personne n'a besoin du bon clavier.">
    <div class="max-w-text" data-demo="search">
      <h3 class="mb-inner text-section font-bold">Essaie : chercher une fiche</h3>
      <!-- Micro simulé ici : il écrit « loyer » après deux secondes -->
      <LaSearch v-model="query" label="Chercher une fiche" placeholder="Que se passe-t-il ?" :options="SHEETS" voice :listening="listening" @voice="listen" @search="result = `Recherche : ${$event}`" @pick="result = `Fiche ${$event}`" />
      <p class="mt-item text-support text-muted">Résultat : <output data-result>{{ result || 'rien encore' }}</output>. Le micro est simulé.</p>
    </div>
    <div data-demo="filters">
      <h3 class="mb-inner text-section font-bold">Essaie : filtrer</h3>
      <LaFilters :active="active" :result-label="`Voir ${visible.length} fiches`" @clear="clear">
        <LaField label="Sujet" group bare><LaFilterChips v-model="themes" label="Sujet" :options="THEMES" multiple /></LaField>
        <LaField label="Format" group bare><LaFilterChips v-model="extras" label="Format" :options="LENGTHS" /></LaField>
      </LaFilters>
      <LaList label="Fiches" class="mt-stack max-w-text" data-filtered><LaRow v-for="sheet in visible" :key="sheet.value" :title="sheet.label" :hint="sheet.hint" :icon="sheet.icon" to="#fiche" /></LaList>
    </div>
  </DsSection>
</template>
