<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 14:44
 @ Description: Carte d'une fiche ou d'un lieu : repère, titre, précision, badges et actions. Avec une adresse, toute la carte se touche ; ses boutons restent à part.
-->
<script setup lang="ts">
import { Tint } from '../enums/Tint';
import type { IconName } from '../tokens/icons.generated';
import { COVERED, SURFACE } from '../utils/surface-class';

withDefaults(defineProps<{
  title: string;
  hint?: string | undefined;
  icon?: IconName | undefined;
  tint?: Tint;
  /** Où mène la carte ; vide : la carte ne se touche pas. */
  to?: string;
  /** Niveau du titre dans la page. */
  level?: 2 | 3 | 4;
}>(), { hint: undefined, icon: undefined, tint: Tint.Indigo, to: '', level: 3 });

defineSlots<{ badges?: () => unknown; default?: () => unknown; actions?: () => unknown }>();
</script>

<template>
  <article class="flex flex-col gap-inner p-inner" :class="[SURFACE, to && COVERED]">
    <div class="flex items-start gap-item">
      <LaIconTile v-if="icon" :icon="icon" :tint="tint" />
      <div class="min-w-0 flex-1">
        <component :is="`h${level}`" class="text-body font-bold">
          <LaAnchor v-if="to" :to="to" class="cover-link">{{ title }}</LaAnchor><template v-else>{{ title }}</template>
        </component>
        <p v-if="hint" class="mt-tight text-support">{{ hint }}</p>
        <div v-if="$slots.badges" class="mt-near flex flex-wrap gap-near"><slot name="badges" /></div>
      </div>
    </div>
    <slot />
    <!-- Au-dessus du lien étiré, sinon l'appui ouvrirait la carte ; calées en bas quand des cartes voisines sont plus hautes -->
    <div v-if="$slots.actions" class="relative z-raised mt-auto flex flex-wrap gap-near"><slot name="actions" /></div>
  </article>
</template>
