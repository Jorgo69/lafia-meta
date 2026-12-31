<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 14:44
 @ Description: Ligne d'une LaList : repère, titre, précision, puis un badge ou une valeur. Avec une adresse, toute la ligne se touche et porte une flèche.
-->
<script setup lang="ts">
import { IconSize } from '../enums/IconSize';
import { Tint } from '../enums/Tint';
import type { IconName } from '../tokens/icons.generated';
import { COVERED } from '../utils/surface-class';

withDefaults(defineProps<{
  title: string;
  hint?: string | undefined;
  icon?: IconName | undefined;
  tint?: Tint;
  to?: string;
}>(), { hint: undefined, icon: undefined, tint: Tint.Indigo, to: '' });
</script>

<template>
  <!-- Focus vers l'intérieur : le cadre de la liste couperait un anneau extérieur -->
  <li class="flex min-h-tall items-center gap-item px-inner py-item" :class="to && [COVERED, 'foc-link:-outline-offset-halo first:rounded-t-lg last:rounded-b-lg']">
    <LaIconTile v-if="icon" :icon="icon" :tint="tint" />
    <!-- Faute de place, le badge passe sous le titre plutôt que de l'écraser -->
    <div class="flex min-w-0 flex-1 flex-wrap items-center gap-near">
      <div class="min-w-0 flex-1 basis-picture-lg">
        <LaAnchor v-if="to" :to="to" class="cover-link font-bold">{{ title }}</LaAnchor><span v-else class="font-bold">{{ title }}</span>
        <p v-if="hint" class="mt-tight text-support">{{ hint }}</p>
      </div>
      <slot />
    </div>
    <LaIcon v-if="to" name="chevron-right" :size="IconSize.Small" />
  </li>
</template>
