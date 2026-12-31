<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:00
 @ Description: « Aller au contenu » : premier arrêt au clavier, invisible sinon. Évite de traverser le menu à chaque page.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import { CONTENT_ID } from '../tokens/behavior';

const texts = useUiTexts();

/** Donne le curseur au contenu, sans toucher à l'adresse : Retour garderait une étape inutile. */
function skip(): void {
  document.getElementById(CONTENT_ID)?.focus();
}
</script>

<template>
  <a :href="`#${CONTENT_ID}`" class="stroke-sun sr-only rounded-md bg-action px-inner py-near font-bold text-on-action no-underline outline-focus focus-visible:not-sr-only focus-visible:fixed focus-visible:top-near focus-visible:start-near focus-visible:z-message focus-visible:outline-halo focus-visible:outline-offset-halo focus-visible:outline-solid" @click.prevent="skip">{{ texts.skipToContent }}</a>
</template>
