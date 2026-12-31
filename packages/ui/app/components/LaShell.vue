<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:00
 @ Description: Cadre de tous les écrans : en-tête, contenu, barre du bas au téléphone ou menu à gauche sur grand écran, bandeau hors ligne et messages.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 17:30 (écrans, lot A)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 18:20 (écrans, lot C)
-->
<script setup lang="ts">
import { CONTENT_ID } from '../tokens/behavior';
import type { NavEntry } from '../utils/nav-entry';

defineProps<{ entries: readonly NavEntry[] }>();

/** L'écran lui-même se pose dedans, avec LaPage. */
defineSlots<{ brand?: () => unknown; default?: () => unknown; end?: () => unknown }>();
</script>

<template>
  <!-- Les deux menus existent dans la page, le CSS montre le bon : rien ne saute au chargement -->
  <div class="min-h-dvh desktop:flex">
    <LaSkipLink />
    <LaSideNav :entries="entries" class="hidden desktop:flex">
      <template v-if="$slots.brand" #brand><slot name="brand" /></template>
      <template v-if="$slots.end" #end><slot name="end" /></template>
    </LaSideNav>
    <main :id="CONTENT_ID" tabindex="-1" class="min-w-0 flex-1 pb-dock outline-none desktop:px-gutter desktop:pt-stack">
      <div class="mx-auto max-w-content"><slot /></div>
    </main>
    <LaTabBar :entries="entries" class="desktop:hidden" />
  </div>
</template>
