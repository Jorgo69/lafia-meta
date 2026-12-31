<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:10
 @ Description: Barre d'enregistrement, collée en bas de l'éditeur : dit ce qui n'est pas enregistré, et pourquoi on ne peut pas encore publier.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 19:36 (lot F)
-->
<script setup lang="ts">
import type { WorkStatus } from '../enums/WorkStatus';

const props = withDefaults(defineProps<{
  status: WorkStatus;
  /** Des changements attendent d'être enregistrés. */
  dirty: boolean;
  /** Raison qui empêche de publier ; vide : on peut. */
  blocked?: string;
  /** Message en cas d'échec ; à défaut, un message général. */
  failText?: string;
  save: () => unknown;
  publish: () => unknown;
}>(), { blocked: '', failText: '' });
const texts = useAdminTexts();

/** Fermer l'onglet avec des changements en attente : le navigateur demande confirmation. */
function onLeave(event: BeforeUnloadEvent): void {
  if (props.dirty) event.preventDefault();
}
onMounted(() => window.addEventListener('beforeunload', onLeave));
onBeforeUnmount(() => window.removeEventListener('beforeunload', onLeave));
</script>

<template>
  <div data-savebar class="stroke-surface sticky above-tabbar z-docked flex flex-col gap-item rounded-xl bg-page desktop:rounded-b-none p-inner pb-safe tablet:flex-row tablet:items-start">
    <div class="flex flex-1 flex-wrap items-center gap-near tablet:min-h-control">
      <LaStatusBadge :status="status" />
      <p role="status" class="text-support text-muted">{{ dirty ? texts.unsaved : texts.allSaved }}</p>
    </div>
    <div class="grid flex-1 grid-cols-2 items-start gap-near">
      <LaActionButton :label="texts.save" :done-label="texts.saved" variant="secondary" :fail-text="failText" :action="save" />
      <LaActionButton :label="texts.publish" :done-label="texts.published" :disabled-reason="blocked" :fail-text="failText" :action="publish" />
    </div>
  </div>
</template>
