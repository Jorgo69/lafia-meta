<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:10
 @ Description: Avancement : une barre et le compte écrit (« 42 sur 60 »).
-->
<script setup lang="ts">
const props = defineProps<{ label: string; value: number; max: number }>();
const texts = useAdminTexts();
const share = computed(() => `${props.max > 0 ? Math.min(props.value / props.max, 1) * 100 : 0}%`);
</script>

<template>
  <div>
    <p class="flex flex-wrap justify-between gap-near"><span class="font-bold">{{ label }}</span><span class="text-support text-muted">{{ fillText(texts.progress, { value, max }) }}</span></p>
    <!-- Dessinée : la largeur dépend des données, elle ne peut pas être une classe -->
    <svg role="progressbar" :aria-label="label" :aria-valuenow="value" aria-valuemin="0" :aria-valuemax="max" class="stroke-sun mt-near block h-dot w-full rounded-full bg-skeleton"><rect height="100%" :width="share" class="fill-done" /></svg>
  </div>
</template>
