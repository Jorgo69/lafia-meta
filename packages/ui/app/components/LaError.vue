<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 16:30
 @ Description: Un écran ou une partie n'a pas pu s'afficher : ce qui se passe en mots simples, puis « Réessayer » si cela peut changer quelque chose. Jamais de code technique.
-->
<script setup lang="ts">
import { ErrorKind } from '../enums/ErrorKind';
import { IllustrationName } from '../enums/IllustrationName';
import { Tint } from '../enums/Tint';
import type { IconName } from '../tokens/icons.generated';
import type { UiTexts } from '../composables/useUiTexts';

const props = withDefaults(defineProps<{
  kind: ErrorKind;
  /** Remplace le titre de la situation (« La liste n'est pas arrivée »). */
  title?: string;
  /** Nouvel essai ; une promesse rejetée le dit et permet de recommencer. */
  retry?: (() => unknown) | undefined;
  level?: 1 | 2 | 3 | 4;
}>(), { title: '', retry: undefined, level: 2 });

/** Autre issue : retour à l'accueil, numéros d'urgence. */
defineSlots<{ actions?: () => unknown }>();

const texts = useUiTexts();

const FACES: Record<ErrorKind, { title: keyof UiTexts; text: keyof UiTexts; illustration: IllustrationName; tint: Tint; icon: IconName }> = {
  [ErrorKind.Offline]: { title: 'offlineTitle', text: 'offlineText', illustration: IllustrationName.Cut, tint: Tint.Violet, icon: 'wifi-off' },
  [ErrorKind.NotFound]: { title: 'notFoundTitle', text: 'notFoundText', illustration: IllustrationName.Lost, tint: Tint.Indigo, icon: 'search-x' },
  [ErrorKind.Busy]: { title: 'busyTitle', text: 'busyText', illustration: IllustrationName.Family, tint: Tint.Green, icon: 'hourglass' },
  [ErrorKind.Server]: { title: 'serverTitle', text: 'serverText', illustration: IllustrationName.Cut, tint: Tint.Red, icon: 'triangle-alert' },
};
const face = computed(() => FACES[props.kind]);
// Une page absente le restera : réessayer ferait perdre du temps et des données
const retries = computed(() => props.retry !== undefined && props.kind !== ErrorKind.NotFound);
</script>

<template>
  <LaState role="alert" :title="title || texts[face.title]" :text="texts[face.text]" :illustration="face.illustration" :tint="face.tint" :icon="face.icon" :level="level">
    <template v-if="retries || $slots.actions" #actions>
      <LaActionButton v-if="retries" :label="texts.retry" :done-label="texts.retried" icon="refresh-cw" :action="() => retry?.()" />
      <slot name="actions" />
    </template>
  </LaState>
</template>
