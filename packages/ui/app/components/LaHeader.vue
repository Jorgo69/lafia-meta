<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:00
 @ Description: En-tête indigo d'un écran : nom de la rubrique ou flèche de retour, actions, grand titre avec son image cousue. Bord à bord au téléphone, en carte sur grand écran.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import { ButtonVariant } from '../enums/ButtonVariant';
import type { IllustrationName } from '../enums/IllustrationName';

withDefaults(defineProps<{
  /** Rubrique, sur la première ligne ; sur grand écran, le menu de gauche la montre déjà. */
  name?: string;
  /** Grand titre de l'écran ; vide : la page porte le sien. */
  title?: string;
  illustration?: IllustrationName | undefined;
  /** Page parente : montre la flèche de retour. */
  back?: string;
}>(), { name: '', title: '', illustration: undefined, back: '' });

/** `actions` : langue, partager ; par défaut : recherche, sous le titre. */
defineSlots<{ actions?: () => unknown; default?: () => unknown }>();

const texts = useUiTexts();
const goBack = useAppBack();
</script>

<template>
  <!-- Rien n'est coupé ici : les propositions de la recherche débordent de l'en-tête -->
  <header class="flex flex-col bg-brand pt-status text-on-brand desktop:rounded-xl desktop:pt-stack">
    <div v-if="back || name || $slots.actions" class="flex min-h-control items-center justify-between gap-near px-gutter">
      <LaIconButton v-if="back" icon="arrow-left" :label="texts.back" :variant="ButtonVariant.Brand" @click="goBack(back)" />
      <p v-if="name" class="min-w-0 flex-1 text-section font-bold desktop:hidden">{{ name }}</p>
      <div v-if="$slots.actions" class="ms-auto flex items-center gap-near"><slot name="actions" /></div>
    </div>
    <div v-if="title || illustration" class="mt-auto flex items-end justify-between gap-item px-gutter pt-item">
      <h1 v-if="title" class="min-w-0 flex-1 self-center pb-inner text-display font-bold desktop:text-display-lg">{{ title }}</h1>
      <LaIllustration v-if="illustration" :name="illustration" on-brand class="ms-auto w-picture shrink-0 desktop:w-picture-lg" />
    </div>
    <div v-if="$slots.default" class="relative px-gutter pb-stack text-ink"><slot /></div>
    <!-- Au téléphone, la page monte sur l'en-tête avec ses coins ronds -->
    <div aria-hidden="true" class="h-stack rounded-t-xl bg-page desktop:hidden" :class="{ 'mt-item': !title && !illustration && !$slots.default }" />
  </header>
</template>
