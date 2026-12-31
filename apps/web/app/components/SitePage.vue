<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 18:20
 @ Description: Un écran du site : en-tête, contenu, et mention quand la langue choisie manque.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 19:36 (lot F)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import { SHARE_SIZE } from '#shared/utils/app-icons';

defineSlots<{ header?: () => unknown; aside?: () => unknown; default?: () => unknown }>();

const site = await useSite();
const language = useLanguage();
const texts = useWebTexts();
/** Où en est la langue choisie ; vide : traduite et relue, rien à dire. */
const progress = computed(() => {
  const chosen = site.value.languages.find((item) => item.value === language.value);
  if (!chosen || chosen.reviewed) return '';
  if (language.value !== site.value.language) return fillText(texts.value.notTranslated, { language: chosen.label });

  return chosen.progress < 100 ? fillText(texts.value.translationOngoing, { percent: chosen.progress }) : texts.value.translationUnreviewed;
});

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
    <LaMessage v-if="progress" tone="info" :title="progress" />
    <slot />
    <HelpLink />
  </LaPage>
</template>
