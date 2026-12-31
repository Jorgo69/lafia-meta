<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Formulaire : à l'envoi, chaque champ montre ce qui ne va pas et le premier reçoit le curseur. Rien ne part tant qu'il reste une erreur.
-->
<script setup lang="ts">
import { type FieldCheck, FORM_KEY } from '../composables/useField';
import type { IconName } from '../tokens/icons.generated';

defineProps<{
  submitLabel: string;
  /** Texte affiché un instant après la réussite. */
  doneLabel: string;
  /** Envoi ; une promesse rejetée affiche l'échec et « Réessayer ». */
  action: () => unknown;
  icon?: IconName;
  failText?: string;
}>();

const form = ref<HTMLFormElement>();
const checks = new Set<FieldCheck>();
provide(FORM_KEY, (check) => {
  checks.add(check);

  return () => { checks.delete(check); };
});

/**
 * Contrôle tous les champs, sans s'arrêter au premier.
 * @returns vrai si l'envoi peut partir
 */
function ready(): boolean {
  const valid = [...checks].map((check) => check()).every(Boolean);
  if (!valid) void focusFirstIssue();

  return valid;
}

/** Place le curseur sur le premier champ en erreur, dans l'ordre de l'écran. */
async function focusFirstIssue(): Promise<void> {
  await nextTick();
  const wrong = form.value?.querySelector<HTMLElement>('[aria-invalid=true]');
  const target = wrong?.matches('input, textarea, button') ? wrong : wrong?.querySelector<HTMLElement>('button');
  target?.focus();
}
</script>

<template>
  <!-- novalidate : nos messages, dans la langue choisie, à la place de ceux du navigateur -->
  <form ref="form" novalidate class="flex flex-col gap-stack" @submit.prevent>
    <slot />
    <LaActionButton type="submit" :label="submitLabel" :done-label="doneLabel" :action="action" :guard="ready" v-bind="{ ...(icon ? { icon } : {}), ...(failText ? { failText } : {}) }" />
  </form>
</template>
