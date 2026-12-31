<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Mettre Lafia sur l'écran d'accueil : un bouton là où le navigateur le permet, la marche à suivre sur iPhone, rien ailleurs.
-->
<script setup lang="ts">
const texts = useWebTexts();
const { state, install } = useInstall();
const steps = computed(() => [{ title: texts.value.installApple1 }, { title: texts.value.installApple2 }, { title: texts.value.installApple3 }]);
</script>

<template>
  <LaCard v-if="state === 'ready' || state === 'apple'" :title="texts.installTitle" :hint="texts.installText" icon="download" tint="yellow" :level="2">
    <LaSteps v-if="state === 'apple'" :steps="steps" />
    <template v-if="state === 'ready'" #actions><LaButton icon="download" @click="install">{{ texts.install }}</LaButton></template>
  </LaCard>
</template>
