<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Qui a fait quoi sur cet élément, et reprendre une ancienne version.
-->
<script setup lang="ts">
import type { EntryData, EntryRevision } from '#shared/types/admin';

defineProps<{ revisions: readonly EntryRevision[]; canEdit: boolean }>();
/** Ancienne version à remettre dans l'éditeur ; rien n'est enregistré avant que la personne le fasse. */
defineEmits<{ restore: [data: EntryData] }>();
const ui = useUiTexts();
</script>

<template>
  <LaDisclosure :title="SCREEN.editor.history">
    <LaList :label="SCREEN.editor.history">
      <LaRow v-for="revision in revisions" :key="revision.id" :title="SCREEN.actions[revision.action]" :hint="`${formatDay(revision.at.slice(0, 10), ui.dateLocale)}, ${revision.by || SCREEN.editor.system}`">
        <LaButton v-if="canEdit && revision.data" size="sm" variant="secondary" icon="undo-2" @click="$emit('restore', revision.data)">{{ SCREEN.editor.restore }}</LaButton>
      </LaRow>
    </LaList>
  </LaDisclosure>
</template>
