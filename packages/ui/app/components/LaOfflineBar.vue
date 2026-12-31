<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 16:30
 @ Description: Bandeau « Pas d'internet » : reste tant que la connexion manque, puis dit un instant qu'elle est revenue. À poser une fois, en haut de l'écran.
-->
<script setup lang="ts">
import { MessageTone } from '../enums/MessageTone';
import { FLASH_DURATION_MS } from '../tokens/behavior';

const props = withDefaults(defineProps<{
  /** État imposé ; absent : la vraie connexion du téléphone. */
  online?: boolean | undefined;
  /** Jour où les informations affichées ont été gardées (« 2026-12-31 »). */
  savedOn?: string;
}>(), { online: undefined, savedOn: '' });

const texts = useUiTexts();
const real = useOnline();
const connected = computed(() => props.online ?? real.value);
const back = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

const text = computed(() => {
  const date = formatDay(props.savedOn, texts.value.dateLocale);

  return date ? `${texts.value.offlineText} ${fillText(texts.value.savedOn, { date })}` : texts.value.offlineText;
});

// Le retour ne s'annonce qu'après une vraie coupure, jamais à l'ouverture
watch(connected, (now) => {
  clearTimeout(timer);
  back.value = now;
  if (now) timer = setTimeout(() => { back.value = false; }, FLASH_DURATION_MS);
});
onScopeDispose(() => clearTimeout(timer));
</script>

<template>
  <!-- La zone existe toujours : un lecteur d'écran n'annonce que ce qui change dedans -->
  <div role="status">
    <LaMessage v-if="!connected" :tone="MessageTone.Warning" icon="wifi-off" :title="texts.offlineTitle" :text="text" />
    <LaMessage v-else-if="back" :tone="MessageTone.Success" :title="texts.onlineAgain" />
  </div>
</template>
