<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:00
 @ Description: Menu de gauche, sur grand écran : mêmes entrées que la barre du bas, même rond jaune au creux d'une encoche.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 18:20 (écrans, lot C)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import type { NavEntry } from '../utils/nav-entry';

const props = defineProps<{ entries: readonly NavEntry[] }>();
/** `brand` : nom ou logo, en haut ; `end` : tout en bas. */
defineSlots<{ brand?: () => unknown; end?: () => unknown }>();
const texts = useUiTexts();
const { active, onTap } = useNavigation(() => props.entries);
</script>

<template>
  <nav :aria-label="texts.mainMenu" class="stay-rail sticky top-0 z-docked flex min-h-dvh w-rail shrink-0 flex-col gap-group self-start bg-nav py-stack text-on-brand">
    <div v-if="$slots.brand" class="text-center text-section font-bold"><slot name="brand" /></div>
    <ul role="list" class="flex flex-col gap-item">
      <li v-for="entry in entries" :key="entry.to">
        <LaAnchor
          :to="entry.to"
          :aria-current="entry.to === active ? 'page' : undefined"
          class="group/link relative flex flex-col items-center px-near text-center text-label text-on-brand no-underline outline-focus-brand -outline-offset-halo foc:outline-halo foc:outline-solid"
          :class="{ 'font-bold': entry.to === active }"
          @click="onTap(entry)"
        >
          <!-- Le nom remonte vers l'icône : l'encoche est plus haute que le rond -->
          <span class="-mb-near grid h-notch w-full place-items-center">
            <template v-if="entry.to === active">
              <!-- De la couleur de la page : le menu semble creusé -->
              <svg aria-hidden="true" viewBox="0 0 40 88" class="absolute top-0 end-0 h-notch w-notch-deep fill-page rtl:-scale-x-100"><path d="M40 0V4C40 12 35 14 28 17C14 22 7 32 7 44C7 56 14 66 28 71C35 74 40 76 40 84V88Z" /></svg>
              <span class="glide-bubble stroke-sun absolute top-0 -end-rise mt-inner grid size-bubble place-items-center rounded-full bg-accent text-on-accent"><LaIcon :name="entry.icon" /></span>
            </template>
            <span v-else class="grid size-bubble place-items-center rounded-full transition-colors duration-fast group-hover/link:bg-brand-soft group-hover/link:text-on-brand-soft"><LaIcon :name="entry.icon" /></span>
          </span>
          {{ entry.label }}
        </LaAnchor>
      </li>
    </ul>
    <div v-if="$slots.end" class="mt-auto flex flex-col items-center gap-near px-near"><slot name="end" /></div>
  </nav>
</template>
