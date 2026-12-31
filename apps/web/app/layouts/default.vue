<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 18:20
 @ Description: Cadre permanent du site : le menu, réglé dans l'admin, reste en place quand l'écran change.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 19:36 (lot F)
-->
<script setup lang="ts">
const site = await useSite();
useSiteLook(site);
</script>

<template>
  <LaShell :entries="site.menu">
    <template #brand>{{ site.name }}</template>
    <slot />
  </LaShell>
</template>
