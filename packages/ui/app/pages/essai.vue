<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 18:20
 @ Description: Cadre de l'écran d'essai : le menu reste en place, l'écran change dedans.
-->
<script setup lang="ts">
import type { NavEntry } from '../utils/nav-entry';

const ENTRIES: readonly NavEntry[] = [
  { to: '/essai', label: 'Accueil', icon: 'house' }, { to: '/essai/citoyen', label: '229 Citoyen', icon: 'scale' },
  { to: '/essai/ussd', label: 'Codes USSD', icon: 'hash' }, { to: '/essai/plus', label: 'Plus', icon: 'menu' },
];
</script>

<template>
  <LaShell :entries="ENTRIES">
    <template #brand>Lafia</template>
    <NuxtPage />
  </LaShell>
</template>
