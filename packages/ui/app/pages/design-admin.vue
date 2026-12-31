<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:10
 @ Description: Catalogue des composants de l'admin, à part de celui des visiteurs : tableaux, éditeur de blocs, traductions.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 17:30 (écrans, lot A)
-->
<script setup lang="ts">
// Page de travail : absente (404) quand NUXT_PUBLIC_DESIGN_SYSTEM vaut false
if (!useRuntimeConfig().public.designSystem) {
  throw createError({ statusCode: 404 });
}

useHead({ title: 'Lafia, design system de l\'admin', meta: [{ name: 'robots', content: 'noindex' }] });
const SECTIONS = [{ id: 'tableaux', label: 'Tableaux' }, { id: 'editeur', label: 'Éditeur de fiche' }, { id: 'traductions', label: 'Traductions' }] as const;
</script>

<template>
  <main class="mx-auto flex max-w-content flex-col gap-part px-gutter pt-part">
    <header class="flex flex-col gap-stack">
      <h1 class="text-display font-bold desktop:text-display-lg">Admin Lafia</h1>
      <LaThemeSwitcher />
      <nav aria-label="Sections"><ul class="flex flex-wrap gap-x-stack gap-y-near"><li v-for="section in SECTIONS" :key="section.id"><LaLink :to="`#${section.id}`">{{ section.label }}</LaLink></li><li><LaLink to="/design-system">Catalogue des visiteurs</LaLink></li></ul></nav>
    </header>
    <DsTables />
    <DsTranslations />
    <DsEditor />
  </main>
</template>
