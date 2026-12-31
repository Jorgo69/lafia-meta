<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Un texte à traduire, enregistré tout seul après une pause. « Valider » le montre sur le site.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import { WorkStatus } from '@lafia/ui/app/enums/WorkStatus';
import type { TextToTranslate } from '#shared/types/admin';

const props = defineProps<{ item: TextToTranslate; language: string; code: string; letters: readonly string[] }>();
/** Pause avant d'enregistrer : le temps de finir un mot, pas une phrase. */
const PAUSE_MS = 1500;

const text = ref(props.item.text);
const status = ref<WorkStatus>(props.item.status);
const issue = ref('');
let timer: ReturnType<typeof setTimeout> | undefined;
let waiting = false;

const shown = ref(props.item.shown);

/** Envoie la traduction ; `validated` la publie comme relue, `show` la publie sans relecture. */
async function send(validated: boolean, show = false): Promise<void> {
  clearTimeout(timer);
  waiting = false;
  issue.value = '';
  try {
    await callApi(`texts/${props.item.entryId}`, { method: 'PUT', body: { language: props.code, path: props.item.path, source: props.item.source, text: text.value, validated, shown: show } });
    shown.value = text.value.trim() !== '' && (shown.value || validated || show);
    status.value = validated ? WorkStatus.Valid : text.value.trim() ? WorkStatus.Draft : WorkStatus.Missing;
  } catch (error) {
    issue.value = (error as ApiRefusal).message;
    throw error;
  }
}

watch(text, () => {
  // Le site garde la version d'avant, tant que celle-ci n'est pas validée ou montrée
  if (status.value === WorkStatus.Valid) status.value = WorkStatus.Draft;
  waiting = true;
  clearTimeout(timer);
  timer = setTimeout(() => { void send(false).catch(() => undefined); }, PAUSE_MS);
});
// Page suivante avant la fin de la pause : le texte part quand même
onBeforeUnmount(() => { if (waiting) void send(false).catch(() => undefined); });
</script>

<template>
  <div class="flex flex-col gap-near">
    <LaTranslation v-model="text" :label="item.label" :source="item.source" :language="language" :code="code" :status="status" :letters="letters" :validate="() => send(true)" />
    <div class="flex flex-wrap items-center gap-near">
      <LaBadge v-if="shown" :label="SCREEN.translations.visible" tone="success" />
      <LaActionButton v-if="status !== WorkStatus.Valid && text.trim()" size="sm" variant="secondary" :label="SCREEN.translations.showNow" :done-label="SCREEN.translations.shownNow" :action="() => send(false, true)" />
    </div>
    <LaMessage v-if="issue" tone="danger" :title="issue" />
  </div>
</template>
