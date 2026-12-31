<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 16:30
 @ Description: Chargement d'une liste, de cartes ou d'une fiche : dessine la place du contenu (titre et précision d'une ligne), qui arrive sans rien faire sauter. N'apparaît que s'il dure ; au-delà, il dit que la connexion est lente.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 17:00 (lot 6 : navigation)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import { LoadingKind } from '../enums/LoadingKind';
import { LOADING_COUNT, SLOW_AFTER_MS } from '../tokens/behavior';
import { SURFACE } from '../utils/surface-class';

withDefaults(defineProps<{
  kind?: LoadingKind;
  /** Lignes, cartes ou étapes attendues. */
  count?: number;
}>(), { kind: LoadingKind.Rows, count: LOADING_COUNT });

const texts = useUiTexts();
const slow = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;
onMounted(() => { timer = setTimeout(() => { slow.value = true; }, SLOW_AFTER_MS); });
onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <div class="animate-late">
    <p role="status" class="flex items-center gap-near text-support text-muted" :class="slow ? 'mb-item' : 'sr-only'">
      <LaIcon v-if="slow" name="loader-circle" class="animate-spin" />{{ slow ? texts.loadingSlow : texts.loading }}
    </p>

    <!-- Mêmes marges que LaList et LaRow -->
    <div v-if="kind === LoadingKind.Rows" class="divide-y divide-line overflow-hidden" :class="SURFACE">
      <div v-for="index in count" :key="index" class="flex min-h-tall items-center gap-item px-inner py-item">
        <LaSkeleton block class="size-square" />
        <div class="max-w-narrow flex-1"><LaSkeleton class="me-part" /><LaSkeleton class="mt-tight text-support" /></div>
      </div>
    </div>

    <!-- Mêmes marges que LaCard -->
    <div v-else-if="kind === LoadingKind.Cards" class="grid gap-item tablet:grid-cols-2 desktop:grid-cols-3">
      <div v-for="index in count" :key="index" class="flex items-start gap-item p-inner" :class="SURFACE">
        <LaSkeleton block class="size-square" />
        <div class="max-w-narrow flex-1"><LaSkeleton /><LaSkeleton class="mt-tight text-support" /></div>
      </div>
    </div>

    <!-- Une fiche : son titre, puis ses étapes -->
    <div v-else class="flex max-w-text flex-col gap-group">
      <LaSkeleton class="text-title" />
      <div class="flex flex-col gap-stack">
        <div v-for="index in count" :key="index" class="flex gap-item">
          <LaSkeleton block class="size-track rounded-full" />
          <div class="max-w-narrow flex-1"><LaSkeleton class="me-part" /><LaSkeleton class="mt-tight" /><LaSkeleton class="me-group" /></div>
        </div>
      </div>
    </div>
  </div>
</template>
