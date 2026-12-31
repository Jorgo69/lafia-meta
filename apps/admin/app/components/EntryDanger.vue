<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Retirer du site, remettre, jeter un brouillon, supprimer : ce qui demande de réfléchir avant.
-->
<script setup lang="ts">
import type { Entry } from '#shared/types/admin';

type Question = 'drop' | 'archive' | 'remove';

const props = defineProps<{
  entry: Entry;
  /** Élément unique : il ne se retire pas. */
  single: boolean;
  canEdit: boolean;
  canPublish: boolean;
  change: (path: string, method: 'POST' | 'DELETE', body?: Record<string, unknown>) => Promise<void>;
  remove: () => Promise<void>;
  failText: string;
}>();

const archived = computed(() => props.entry.status === 'archived');
const asked = ref<Question>('drop');
const open = ref(false);

/** Ouvre la fenêtre qui explique ce qui va se passer. */
function ask(question: Question): void {
  asked.value = question;
  open.value = true;
}

const ACTIONS: Record<Question, () => Promise<void>> = {
  drop: () => props.change('draft', 'DELETE'),
  archive: () => props.change('archive', 'POST', { archived: true }),
  remove: () => props.remove(),
};
</script>

<template>
  <div class="flex flex-col gap-near">
    <LaButton v-if="canEdit && entry.status === 'changed'" variant="secondary" icon="undo-2" block @click="ask('drop')">{{ SCREEN.danger.drop.action }}</LaButton>
    <template v-if="!single">
      <LaActionButton v-if="canPublish && archived" :label="SCREEN.danger.back" :done-label="SCREEN.danger.backDone" icon="eye" variant="secondary" :fail-text="failText" :action="() => change('archive', 'POST', { archived: false })" />
      <LaButton v-else-if="canPublish && entry.published" variant="secondary" icon="eye-off" block @click="ask('archive')">{{ SCREEN.danger.archive.action }}</LaButton>
      <LaButton v-if="canEdit && !entry.published" variant="delete" icon="trash-2" block @click="ask('remove')">{{ SCREEN.danger.remove.action }}</LaButton>
    </template>
    <LaConfirm v-model:open="open" :title="SCREEN.danger[asked].title" :text="SCREEN.danger[asked].text" :confirm-label="SCREEN.danger[asked].action" :done-label="SCREEN.danger[asked].done" :fail-text="failText" :action="ACTIONS[asked]" />
  </div>
</template>
