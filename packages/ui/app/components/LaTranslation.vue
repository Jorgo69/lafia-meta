<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:10
 @ Description: Un texte à traduire : l'original d'un côté, la traduction de l'autre, son état et sa validation. Dit quand l'original a changé.
-->
<script setup lang="ts">
import { WorkStatus } from '../enums/WorkStatus';
import { SURFACE } from '../utils/surface-class';

defineProps<{
  /** Où se trouve ce texte (« Accueil, titre »). */
  label: string;
  source: string;
  /** Langue de la traduction, écrite, puis son code (« fon »). */
  language: string;
  code: string;
  status: WorkStatus;
  letters: readonly string[];
  validate: () => unknown;
}>();
const model = defineModel<string>({ required: true });
const texts = useAdminTexts();
</script>

<template>
  <article class="flex flex-col gap-item p-inner" :class="SURFACE">
    <header class="flex flex-wrap items-center justify-between gap-near"><h3 class="font-bold">{{ label }}</h3><LaStatusBadge :status="status" /></header>
    <LaMessage v-if="status === WorkStatus.Stale" tone="warning" :title="texts.staleHint" />
    <div class="grid gap-item desktop:grid-cols-2 desktop:gap-stack">
      <div class="flex flex-col gap-near"><p class="font-bold">{{ texts.original }}</p><p class="rounded-lg bg-sunken px-inner py-item whitespace-pre-line text-ink">{{ source }}</p></div>
      <div class="flex flex-col gap-item">
        <LaLetterBar :letters="letters">
          <LaField :label="fillText(texts.translationIn, { language })" bare :help="status === WorkStatus.Missing ? texts.missingHint : undefined"><LaTextarea v-model="model" :lang="code" /></LaField>
        </LaLetterBar>
        <LaActionButton v-if="status !== WorkStatus.Valid" :label="texts.validate" :done-label="texts.validated" icon="check" variant="secondary" :disabled-reason="model.trim() ? '' : texts.writeFirst" :action="validate" />
      </div>
    </div>
  </article>
</template>
