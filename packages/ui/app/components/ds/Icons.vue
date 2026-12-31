<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Catalogue : toutes les icônes de Lafia, rangées par usage, puis les illustrations cousues.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 16:30 (lot 4 : tailles nommées ; lot 5 : retours et fenêtres)
-->
<script setup lang="ts">
import { IllustrationName } from '../../enums/IllustrationName';
import { ICON_GROUPS } from '../../tokens/icon-list';
import type { IconName } from '../../tokens/icons.generated';

/** Couples nom, sens d'un groupe, typés. */
const groups = ICON_GROUPS.map((group) => ({ title: group.title, icons: Object.entries(group.icons) as [IconName, string][] }));

const PICTURES = [
  { name: IllustrationName.Police, label: 'Police et justice', class: 'bg-tint-indigo' },
  { name: IllustrationName.Home, label: 'Maison et terrain', class: 'bg-tint-yellow' },
  { name: IllustrationName.Work, label: 'Travail', class: 'bg-tint-green' },
  { name: IllustrationName.Family, label: 'Famille', class: 'bg-tint-red' },
  { name: IllustrationName.Scam, label: 'Arnaques', class: 'bg-tint-violet' },
  { name: IllustrationName.Health, label: 'Santé', class: 'bg-tint-green' },
  { name: IllustrationName.Empty, label: 'Rien à montrer', class: 'bg-tint-green' },
  { name: IllustrationName.Cut, label: 'Coupure', class: 'bg-tint-violet' },
  { name: IllustrationName.Lost, label: 'Page introuvable', class: 'bg-tint-indigo' },
] as const;
</script>

<template>
  <DsSection id="icones" title="Icônes et illustrations" hint="Une icône n'est jamais seule : un texte l'accompagne, ou un nom lu par les lecteurs d'écran.">
    <div v-for="group in groups" :key="group.title">
      <h3 class="mb-inner text-section font-bold">{{ group.title }}</h3>
      <ul class="grid grid-cols-3 gap-x-item gap-y-stack tablet:grid-cols-6 desktop:grid-cols-9">
        <li v-for="[name, label] in group.icons" :key="name" class="flex flex-col items-center gap-near text-center text-caption" :title="name">
          <span class="stroke-sun grid size-square place-items-center rounded-md bg-sunken"><LaIcon :name="name" /></span>{{ label }}
        </li>
      </ul>
    </div>
    <ul class="grid grid-cols-2 gap-item tablet:grid-cols-3">
      <li v-for="picture in PICTURES" :key="picture.name" class="stroke-sun flex flex-col items-center justify-between gap-item rounded-lg p-inner text-center text-label font-bold text-on-tint" :class="picture.class">
        <LaIllustration :name="picture.name" class="w-picture" />{{ picture.label }}
      </li>
    </ul>
    <div class="flex justify-end overflow-hidden rounded-lg bg-brand px-stack pt-stack"><LaIllustration :name="IllustrationName.Hello" class="w-picture-lg" /></div>
  </DsSection>
</template>
