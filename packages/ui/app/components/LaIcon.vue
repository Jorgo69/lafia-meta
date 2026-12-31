<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Icône par son nom, limitée à la liste de Lafia. Décorative : le nom de l'action est porté par le bouton ou le texte à côté.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import { IconSize } from '../enums/IconSize';
import { type IconName, ICONS } from '../tokens/icons.generated';

withDefaults(defineProps<{
  name: IconName;
  size?: IconSize;
}>(), { size: IconSize.Medium });

/** Montrent un sens de lecture : elles se retournent dans une langue qui s'écrit de droite à gauche. */
const TURNING: readonly IconName[] = ['arrow-left', 'arrow-right', 'chevron-right'];

const SIZES: Record<IconSize, string> = {
  [IconSize.Small]: 'size-icon-sm',
  [IconSize.Medium]: 'size-icon-md',
  [IconSize.Large]: 'size-icon-lg',
  [IconSize.Huge]: 'size-icon-xl',
};
</script>

<template>
  <!-- Tracés figés à la construction (icons.generated.ts), jamais une donnée venue de l'extérieur -->
  <svg viewBox="0 0 24 24" aria-hidden="true" class="block shrink-0" :class="[SIZES[size], { 'rtl:-scale-x-100': TURNING.includes(name) }]" v-html="ICONS[name]" />
</template>
