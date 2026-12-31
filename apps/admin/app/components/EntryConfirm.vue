<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Confirmer une information : la mention « à confirmer » disparaît du site. Un changement publié ensuite la remet.
-->
<script setup lang="ts">
const props = defineProps<{
  /** Jour de la confirmation ; vide : pas confirmée. */
  checkedOn: string;
  /** Raison qui empêche de confirmer ; vide : on peut. */
  blocked: string;
  /** Ce que confirmer veut dire pour cette nature. */
  help: string;
  confirm: (confirmed: boolean) => Promise<void>;
  failText: string;
}>();
const ui = useUiTexts();
const done = computed(() => props.checkedOn !== '');
</script>

<template>
  <section class="stroke-surface flex flex-col gap-item rounded-lg bg-page p-inner">
    <div class="flex flex-wrap items-center justify-between gap-near">
      <h2 class="font-bold">{{ SCREEN.confirm.title }}</h2>
      <LaBadge :label="done ? fillText(SCREEN.confirm.done, { date: formatDay(checkedOn, ui.dateLocale) }) : SCREEN.confirm.waiting" :tone="done ? 'success' : 'warning'" :icon="done ? 'circle-check' : 'clock'" />
    </div>
    <p class="text-support">{{ help || SCREEN.confirm.help }}</p>
    <LaActionButton :key="String(done)" :label="done ? SCREEN.confirm.undo : SCREEN.confirm.action" :done-label="SCREEN.confirm.saved" :icon="done ? 'undo-2' : 'check'" variant="secondary" :disabled-reason="blocked" :fail-text="failText" :action="() => confirm(!done)" />
  </section>
</template>
