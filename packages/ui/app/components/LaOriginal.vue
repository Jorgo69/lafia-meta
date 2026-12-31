<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 21:45
 @ Description: Texte d'origine posé sous une traduction pas encore relue : la personne compare et repère une erreur.
-->
<script setup lang="ts">
withDefaults(defineProps<{
  /** Annonce la langue (« En français »). */
  label: string;
  /** Langue du texte d'origine, pour la voix et la coupure des mots. */
  language?: string;
}>(), { language: 'fr' });
defineSlots<{ default?: () => unknown }>();
</script>

<template>
  <div class="border-s-frame border-line-strong ps-item text-support">
    <p class="font-bold text-muted">{{ label }}</p>
    <div :lang="language" dir="ltr" class="mt-near flex flex-col gap-near"><slot /></div>
  </div>
</template>
