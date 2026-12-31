<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:00
 @ Description: Barre du bas, au téléphone : quatre entrées, cinq au plus. La page affichée sort dans un rond jaune, au creux d'une encoche ; son nom est en gras.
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
const texts = useUiTexts();
const { active, onTap } = useNavigation(() => props.entries);
</script>

<template>
  <!-- data-dock : measures.css réserve la place de la barre (messages, bas de page) -->
  <nav data-dock :aria-label="texts.mainMenu" class="stay-bar pointer-events-none fixed inset-x-0 bottom-0 z-docked text-on-brand">
    <ul role="list" class="grid auto-cols-fr grid-flow-col">
      <li v-for="entry in entries" :key="entry.to" class="group relative">
        <!-- Fond dessiné entrée par entrée ; le creux a la couleur de la page, aucun texte ne passe derrière le rond -->
        <span v-if="entry.to === active" aria-hidden="true" class="absolute inset-0 flex flex-col">
          <span class="flex h-notch-deep shrink-0">
            <span class="-me-px flex-1 bg-nav" />
            <svg viewBox="0 0 88 40" preserveAspectRatio="none" class="h-full w-notch max-w-full bg-page fill-nav"><path d="M0 0H4C12 0 14 5 17 12C22 26 32 33 44 33C56 33 66 26 71 12C74 5 76 0 84 0H88V40H0Z" /></svg>
            <span class="-ms-px flex-1 bg-nav" />
          </span>
          <span class="-mt-px flex-1 bg-nav" />
        </span>
        <span v-else aria-hidden="true" class="absolute inset-0 -mx-px bg-nav group-first:rounded-ss-lg group-last:rounded-se-lg" />
        <LaAnchor
          :to="entry.to"
          :aria-current="entry.to === active ? 'page' : undefined"
          class="group/link pointer-events-auto relative flex min-h-bar flex-col items-center gap-tight px-tight pt-near pb-gesture text-center text-caption text-on-brand no-underline -outline-offset-halo outline-focus-brand foc:outline-halo foc:outline-solid"
          :class="{ 'font-bold': entry.to === active }"
          @click="onTap(entry)"
        >
          <span v-if="entry.to === active" class="glide-bubble stroke-sun absolute inset-x-0 -top-rise mx-auto grid size-bubble place-items-center rounded-full bg-accent text-on-accent"><LaIcon :name="entry.icon" /></span>
          <span class="grid size-icon-md place-items-center"><LaIcon v-if="entry.to !== active" :name="entry.icon" class="transition-transform duration-fast group-active/link:scale-press-round" /></span>
          {{ entry.label }}
        </LaAnchor>
      </li>
    </ul>
  </nav>
</template>
