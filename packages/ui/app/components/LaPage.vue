<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 18:20
 @ Description: Un écran, posé dans LaShell : en-tête, panneau à côté ou dessous, puis le contenu. C'est lui qui change ; le menu reste.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 19:36 (lot F)
-->
<script setup lang="ts">
/** `aside` : à droite de l'en-tête sur grand écran, dessous au téléphone (urgence). */
defineSlots<{ header?: () => unknown; aside?: () => unknown; default?: () => unknown }>();

const savedOn = useSavedOn();
</script>

<template>
  <div>
    <div class="desktop:grid desktop:gap-stack" :class="{ 'desktop:grid-cols-lead': $slots.aside }">
      <slot name="header" />
      <div v-if="$slots.aside" class="px-gutter pb-stack desktop:px-0 desktop:pb-0 desktop:*:h-full"><slot name="aside" /></div>
    </div>
    <div class="flex flex-col gap-group px-gutter pt-item desktop:px-0 desktop:pt-group">
      <LaOfflineBar :saved-on="savedOn" class="empty:-mb-group" />
      <slot />
    </div>
  </div>
</template>
