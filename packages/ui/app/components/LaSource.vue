<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 14:44
 @ Description: D'où vient l'information : texte officiel, date de vérification, lien. Au bas de chaque fiche de droit.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 17:55 (lot 5 : retours et fenêtres ; écrans, lot B)
-->
<script setup lang="ts">
import { BadgeTone } from '../enums/BadgeTone';
import { SURFACE } from '../utils/surface-class';

const props = withDefaults(defineProps<{
  title: string;
  /** Article précis. */
  reference?: string | undefined;
  to?: string;
  /** Jour de la dernière relecture (« 2026-12-31 ») ; vide : la fiche le dit. */
  checkedOn?: string;
  /** Texte du lien, quand il ne mène pas à un texte officiel. */
  linkText?: string;
}>(), { reference: undefined, to: '', checkedOn: '', linkText: '' });

const texts = useUiTexts();

const checked = computed(() => {
  const date = formatDay(props.checkedOn, texts.value.dateLocale);

  return date && fillText(texts.value.checkedOn, { date });
});
</script>

<template>
  <div class="flex flex-col items-start gap-near p-inner" :class="SURFACE">
    <div>
      <p class="text-support text-muted">{{ texts.source }}</p>
      <p class="font-bold">{{ title }}</p>
      <p v-if="reference" class="text-support">{{ reference }}</p>
    </div>
    <LaBadge v-if="checked" :label="checked" :tone="BadgeTone.Success" icon="circle-check" />
    <LaBadge v-else :label="texts.notChecked" :tone="BadgeTone.Warning" icon="triangle-alert" />
    <LaLink v-if="to" :to="to">{{ linkText || texts.readOfficial }}</LaLink>
  </div>
</template>
