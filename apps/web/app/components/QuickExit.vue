<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 18:20
 @ Description: Partir vite d'une fiche sensible : une page banale prend sa place, et Retour ne ramène pas à la fiche.
-->
<script setup lang="ts">
const texts = useWebTexts();

/** Remplace la page au lieu d'en ajouter une : elle quitte l'historique du bouton Retour. */
function leave(): void {
  window.location.replace(texts.value.exitTo);
}
</script>

<template>
  <LaButton variant="secondary" icon="x" block @click="leave">{{ texts.quickExit }}</LaButton>
</template>
