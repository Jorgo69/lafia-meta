<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Panneau SOS à huit côtés. Ouvre et ferme les numéros d'urgence, que l'écran place au-dessus pour que le bouton ne bouge pas sous le doigt.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
-->
<script setup lang="ts">
const open = defineModel<boolean>({ required: true });
const texts = useUiTexts();
</script>

<template>
  <button
    type="button"
    :aria-label="open ? texts.sosClose : texts.sosOpen"
    :aria-expanded="open"
    class="group inline-block rounded-xl fill-emergency transition-transform duration-fast ease-out outline-none hov:fill-emergency-hover press:scale-press-round press:fill-emergency-press"
    @click="open = !open"
  >
    <svg aria-hidden="true" viewBox="0 0 104 104" class="block size-sos">
      <path d="M31 2h42l29 29v42l-29 29H31L2 73V31z" class="fill-none stroke-transparent stroke-3 group-focus-visible:stroke-focus group-data-[force=focus]:stroke-focus" />
      <path d="M34 7h36l27 27v36l-27 27H34L7 70V34z" />
      <path d="M37 14h30l23 23v30l-23 23H37L14 67V37z" class="fill-none stroke-on-emergency stroke-4" />
      <text x="52" y="62.5" text-anchor="middle" class="fill-on-emergency font-sans font-bold" font-size="29">SOS</text>
    </svg>
  </button>
</template>
