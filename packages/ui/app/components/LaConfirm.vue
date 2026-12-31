<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 16:30
 @ Description: Demande de confirmation avant ce qui ne se rattrape pas. Un appui à côté ne ferme pas : il faut choisir. L'action ratée laisse la fenêtre ouverte pour réessayer.
-->
<script setup lang="ts">
import { AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogOverlay, AlertDialogPortal, AlertDialogRoot, AlertDialogTitle } from 'reka-ui';
import { ButtonVariant } from '../enums/ButtonVariant';
import type { IconName } from '../tokens/icons.generated';
import { VEIL, WINDOW } from '../utils/surface-class';

const props = withDefaults(defineProps<{
  /** Question (« Retirer cette fiche ? »). */
  title: string;
  /** Ce qui va se passer, en une phrase. */
  text: string;
  /** Verbe de l'action, jamais « OK ». */
  confirmLabel: string;
  /** Texte affiché un instant après la réussite. */
  doneLabel: string;
  action: () => unknown;
  icon?: IconName;
  variant?: ButtonVariant;
  failText?: string;
}>(), { icon: 'trash-2', variant: ButtonVariant.Delete, failText: '' });

const open = defineModel<boolean>('open', { required: true });
const texts = useUiTexts();
useBackClose(open);

/** Ferme seulement si l'action réussit. */
async function confirm(): Promise<void> {
  await props.action();
  open.value = false;
}
</script>

<template>
  <AlertDialogRoot v-model:open="open">
    <AlertDialogPortal>
      <AlertDialogOverlay :class="VEIL" />
      <AlertDialogContent :class="WINDOW">
        <div class="flex min-h-0 flex-col gap-near overflow-y-auto p-inner">
          <AlertDialogTitle class="text-section font-bold">{{ title }}</AlertDialogTitle>
          <AlertDialogDescription>{{ text }}</AlertDialogDescription>
        </div>
        <!-- « Annuler » en dernier, au plus près du pouce : l'erreur la moins grave est la plus facile -->
        <div class="flex flex-col gap-near px-inner pt-near pb-safe">
          <LaActionButton :label="confirmLabel" :done-label="doneLabel" :icon="icon" :variant="variant" :fail-text="failText" :action="confirm" />
          <AlertDialogCancel as-child><LaButton :variant="ButtonVariant.Secondary" block>{{ texts.cancel }}</LaButton></AlertDialogCancel>
        </div>
      </AlertDialogContent>
    </AlertDialogPortal>
  </AlertDialogRoot>
</template>
