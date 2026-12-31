<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Cadre d'une section de /design-system : titre, remarque facultative, contenu.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
-->
<script setup lang="ts">
defineProps<{ id: string; title: string; hint?: string }>();
</script>

<template>
  <section :id="id" class="scroll-mt-stack border-t border-line pt-part">
    <h2 class="text-title font-bold">{{ title }}</h2>
    <p v-if="hint" class="mt-near max-w-text text-support text-muted">{{ hint }}</p>
    <div class="mt-group flex flex-col gap-part"><slot /></div>
  </section>
</template>
