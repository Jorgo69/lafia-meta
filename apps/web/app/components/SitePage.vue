<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 18:20
 @ Description: Un écran du site : en-tête, contenu, et mention quand la langue choisie manque.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 19:36 (lot F)
-->
<script setup lang="ts">
import { SHARE_SIZE } from '#shared/utils/app-icons';

defineSlots<{ header?: () => unknown; aside?: () => unknown; default?: () => unknown }>();

const site = await useSite();
const language = useLanguage();
const texts = useWebTexts();
/** Langue choisie mais pas encore traduite ; vide sinon. */
const missing = computed(() => (language.value === site.value.language ? '' : site.value.languages.find((item) => item.value === language.value)?.label ?? ''));

// Image montrée quand le lien est partagé ; une adresse complète est exigée
const route = useRoute();
const url = useRequestURL();
const shared = computed(() => `${url.origin}/partage${route.path === '/' ? '/accueil' : route.path}.png`);
useSeoMeta({ ogImage: shared, ogImageWidth: SHARE_SIZE.width, ogImageHeight: SHARE_SIZE.height, twitterCard: 'summary_large_image', ogUrl: () => `${url.origin}${route.path}` });
</script>

<template>
  <LaPage>
    <template #header><slot name="header" /></template>
    <template v-if="$slots.aside" #aside><slot name="aside" /></template>
    <LaMessage v-if="missing" tone="info" :title="fillText(texts.notTranslated, { language: missing })" />
    <slot />
  </LaPage>
</template>
