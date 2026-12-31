<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 14:44
 @ Description: Partie qui se déplie : question fréquente, détail. Balise native : marche sans JavaScript, et la recherche du navigateur trouve le texte caché.
-->
<script setup lang="ts">
import { SURFACE } from '../utils/surface-class';

defineProps<{ title: string }>();
</script>

<template>
  <details class="group" :class="SURFACE">
    <summary class="flex min-h-tall cursor-pointer list-none items-center justify-between gap-item rounded-lg px-inner py-item font-bold outline-focus transition-colors duration-fast hov:bg-soft hov:text-on-soft foc:outline-halo foc:outline-offset-halo foc:outline-solid press:bg-soft-press [&::-webkit-details-marker]:hidden">
      {{ title }}<LaIcon name="chevron-down" class="transition-transform duration-base ease-out group-open:-scale-y-100" />
    </summary>
    <div class="flex flex-col gap-near px-inner pt-tight pb-inner"><slot /></div>
  </details>
</template>
