<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:10
 @ Description: Pages d'un tableau : où l'on est, combien il en reste, avancer et reculer.
-->
<script setup lang="ts">
import { TABLE_PAGE_SIZE } from '../tokens/behavior';
import { pageRange } from '../utils/data-column';

const props = withDefaults(defineProps<{ total: number; size?: number }>(), { size: TABLE_PAGE_SIZE });
/** Page affichée, à partir de 1. */
const page = defineModel<number>({ required: true });
const texts = useAdminTexts();
const range = computed(() => pageRange(page.value, props.size, props.total));
</script>

<template>
  <nav :aria-label="fillText(texts.page, { page, pages: range.pages })" class="flex flex-wrap items-center justify-between gap-near">
    <p role="status" class="text-support text-muted">{{ fillText(texts.range, { from: range.from, to: range.to, total }) }}</p>
    <div class="flex items-center gap-near">
      <LaIconButton icon="arrow-left" variant="secondary" :label="texts.previousPage" :disabled="page <= 1" @click="page--" />
      <p class="text-support font-bold">{{ fillText(texts.page, { page, pages: range.pages }) }}</p>
      <LaIconButton icon="arrow-right" variant="secondary" :label="texts.nextPage" :disabled="page >= range.pages" @click="page++" />
    </div>
  </nav>
</template>
