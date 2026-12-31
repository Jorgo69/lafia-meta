<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Catalogue vivant de Lafia : les vrais composants, dans tous leurs états et dans le thème choisi. Modifier un composant change cette page et toute l'application.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 17:30 (lot 3 : champs, choix, recherche ; lot 4 : tailles nommées ; lot 5 : retours et fenêtres ; lot 6 : navigation ; lot 7 : admin ; écrans, lot A)
-->
<script setup lang="ts">
// Page de travail : absente (404) quand NUXT_PUBLIC_DESIGN_SYSTEM vaut false
if (!useRuntimeConfig().public.designSystem) {
  throw createError({ statusCode: 404 });
}

useHead({ title: 'Lafia, design system', meta: [{ name: 'robots', content: 'noindex' }] });

const SECTIONS = [
  { id: 'boutons', label: 'Boutons' }, { id: 'commandes', label: 'Icônes, audio, SOS' }, { id: 'champs', label: 'Champs' }, { id: 'choix', label: 'Choix' },
  { id: 'recherche', label: 'Recherche et filtres' }, { id: 'cartes', label: 'Cartes et listes' }, { id: 'fiche', label: 'Une fiche' }, { id: 'attente', label: 'Attente et erreurs' }, { id: 'messages', label: 'Messages et fenêtres' },
  { id: 'navigation', label: 'Navigation' }, { id: 'couleurs', label: 'Couleurs' },
  { id: 'texte', label: 'Texte et formes' }, { id: 'icones', label: 'Icônes et illustrations' },
] as const;
</script>

<template>
  <main class="mx-auto flex max-w-content flex-col gap-part px-gutter py-part">
    <header class="flex flex-col gap-stack">
      <!-- Dans le même bloc que le titre : vide, le bandeau n'ajoute aucun espace -->
      <div><LaOfflineBar /><h1 class="mt-inner text-display font-bold desktop:text-display-lg">Design system Lafia</h1></div>
      <LaThemeSwitcher />
      <nav aria-label="Sections"><ul class="flex flex-wrap gap-x-stack gap-y-near"><li v-for="section in SECTIONS" :key="section.id"><LaLink :to="`#${section.id}`">{{ section.label }}</LaLink></li><li><LaLink to="/design-admin">Admin</LaLink></li></ul></nav>
    </header>
    <DsButtons />
    <DsControls />
    <DsFields />
    <DsChoices />
    <DsSearch />
    <DsCards />
    <DsGuide />
    <DsStates />
    <DsWindows />
    <DsNavigation />
    <DsColors />
    <DsFoundations />
    <DsIcons />
  </main>
</template>
