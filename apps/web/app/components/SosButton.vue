<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:30
 @ Description: SOS dans l'en-tête de chaque écran : les numéros d'urgence à deux appuis de partout.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 17:55 (écrans, lot B)
-->
<script setup lang="ts">
const open = ref(false);
const texts = useWebTexts();
const ui = useUiTexts();
</script>

<template>
  <LaButton variant="emergency" size="sm" icon="siren" aria-haspopup="dialog" :aria-label="ui.sosOpen" @click="open = true">{{ texts.sos }}</LaButton>
  <LaSheet v-model:open="open" :title="ui.emergencyNumbers"><EmergencyNumbers /></LaSheet>
</template>
