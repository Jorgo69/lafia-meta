<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:30
 @ Description: Choix de la langue, avec les langues ouvertes dans l'admin.
-->
<script setup lang="ts">
const site = await useSite();
const language = useLanguage();
</script>

<template>
  <LaLanguageButton v-if="site.languages.length > 1" v-model="language" :languages="site.languages" />
</template>
