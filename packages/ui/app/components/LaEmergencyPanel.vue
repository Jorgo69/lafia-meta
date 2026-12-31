<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Panneau rouge avec les numéros d'urgence. Les numéros viennent toujours de l'application (l'admin), jamais du composant.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 17:55 (lot 6 : navigation ; écrans, lot A ; écrans, lot B)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
defineProps<{ numbers: readonly { number: string; label: string; hint?: string; original?: string }[] }>();
/** Sous les numéros : lien vers tous les autres. */
defineSlots<{ default?: () => unknown }>();

const texts = useUiTexts();
</script>

<template>
  <section :aria-label="texts.emergencyNumbers" class="flex flex-col justify-center rounded-lg bg-emergency p-item">
    <ul class="flex flex-col gap-near">
      <li v-for="item in numbers" :key="item.number"><LaEmergencyNumber v-bind="item" /></li>
    </ul>
    <div v-if="$slots.default" class="mt-near flex flex-col gap-near text-on-emergency"><slot /></div>
  </section>
</template>
