<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Catalogue : tailles de texte, lettres du fon et du yoruba, espaces, arrondis.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
-->
<script setup lang="ts">
const TEXTS = [
  { name: 'text-display', class: 'text-display font-bold desktop:text-display-lg', sample: 'Qu\'est-ce qui t\'arrive\u00a0?' },
  { name: 'text-title', class: 'text-title font-bold', sample: 'La police m\'arrête sur la route' },
  { name: 'text-section', class: 'text-section font-bold', sample: 'Tes droits, par situation' },
  { name: 'text-body', class: 'text-body', sample: 'Demande la raison du contrôle, poliment.' },
  { name: 'text-label', class: 'text-label font-bold', sample: 'Police et justice' },
  { name: 'text-support', class: 'text-support text-muted', sample: 'Contrôle, amende, abus' },
  { name: 'text-caption', class: 'text-caption', sample: 'Pompiers' },
] as const;
const LETTERS = [
  { name: 'Français', sample: 'é è ç œ à ê' },
  { name: 'Fɔngbè', sample: 'ɖ ɔ ɛ Ɖ Ɔ Ɛ ɔ̌ ɛ́ ɛ̀ ɔ̀' },
  { name: 'Yorùbá', sample: 'ẹ ọ ṣ ẹ́ ọ̀ Ẹ Ọ Ṣ' },
  { name: 'Lettres proches', sample: '118 117 112 I l 1 O 0' },
] as const;
/** Rôles de l'échelle, valeurs dans measures.css. */
const SPACES = [
  { name: 'tight', class: 'w-tight', role: 'Un titre et sa précision' }, { name: 'near', class: 'w-near', role: 'Icône et texte, libellé et champ' },
  { name: 'item', class: 'w-item', role: 'Deux cartes, deux lignes' }, { name: 'inner', class: 'w-inner', role: 'Marge intérieure d\'un champ ou d\'une carte' },
  { name: 'stack', class: 'w-stack', role: 'Deux champs, un titre et son contenu' }, { name: 'group', class: 'w-group', role: 'Deux petits ensembles' },
  { name: 'gutter', class: 'w-gutter', role: 'Bord de l\'écran' }, { name: 'part', class: 'w-part', role: 'Deux parties d\'un écran' },
] as const;
/** Tailles de ce qui se touche. */
const TARGETS = [
  { name: 'touch', class: 'size-touch', role: 'Dans une carte' }, { name: 'square', class: 'size-square', role: 'Bouton icône' }, { name: 'control', class: 'size-control', role: 'Bouton, champ' },
  { name: 'tall', class: 'size-tall', role: 'Urgence, réponse' }, { name: 'finder', class: 'size-finder', role: 'Recherche, écoute' }, { name: 'sos', class: 'size-sos', role: 'Panneau SOS' },
] as const;
const RADII = [
  { name: 'sm, 8', class: 'rounded-sm' }, { name: 'md, 14', class: 'rounded-md' }, { name: 'lg, 20', class: 'rounded-lg' }, { name: 'xl, 28', class: 'rounded-xl' }, { name: 'full', class: 'rounded-full' },
] as const;
</script>

<template>
  <DsSection id="texte" title="Texte et formes">
    <dl>
      <div v-for="item in TEXTS" :key="item.name" class="grid gap-tight border-b border-line py-item tablet:grid-cols-named tablet:items-center">
        <dt class="text-support text-muted">{{ item.name }}</dt><dd :class="item.class">{{ item.sample }}</dd>
      </div>
    </dl>
    <ul class="grid gap-item tablet:grid-cols-2">
      <li v-for="item in LETTERS" :key="item.name" class="stroke-sun rounded-lg bg-info px-inner py-item text-on-info"><span class="block font-bold">{{ item.name }}</span><span class="block text-title" data-letters>{{ item.sample }}</span></li>
    </ul>
    <ul class="flex flex-col gap-item">
      <li v-for="item in SPACES" :key="item.name" class="flex items-center gap-item text-support"><span class="w-picture shrink-0"><span class="block h-mark bg-action" :class="item.class" /></span><span class="w-tall font-bold">{{ item.name }}</span><span class="text-muted">{{ item.role }}</span></li>
    </ul>
    <ul class="flex flex-wrap items-end gap-stack">
      <li v-for="item in TARGETS" :key="item.name" class="text-center text-support"><span class="stroke-sun mx-auto mb-near block rounded-md bg-tint-indigo" :class="item.class" /><span class="block font-bold">{{ item.name }}</span><span class="text-muted">{{ item.role }}</span></li>
    </ul>
    <ul class="flex flex-wrap gap-stack">
      <li v-for="item in RADII" :key="item.name" class="text-center text-support"><span class="stroke-sun mx-auto mb-near block size-finder bg-tint-yellow" :class="item.class" />{{ item.name }}</li>
    </ul>
  </DsSection>
</template>
