<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Cadre de l'admin : le menu reste en place et ne montre que ce que le rôle permet.
-->
<script setup lang="ts">
import type { NavEntry } from '@lafia/ui/app/utils/nav-entry';

const { can } = useSession();
const entries = computed<NavEntry[]>(() => [
  { to: '/', label: SCREEN.menu.home, icon: 'house' },
  { to: '/contenus', label: SCREEN.menu.contents, icon: 'file-text' },
  ...(can('translate') ? [{ to: '/traductions', label: SCREEN.menu.translations, icon: 'languages' } as const] : []),
  ...(can('laws') ? [{ to: '/lois', label: SCREEN.menu.laws, icon: 'scale' } as const] : []),
  { to: '/plus', label: SCREEN.menu.more, icon: 'menu' },
]);
</script>

<template>
  <LaShell :entries="entries">
    <template #brand>{{ SCREEN.name }}</template>
    <slot />
  </LaShell>
</template>
