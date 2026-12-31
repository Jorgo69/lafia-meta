<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 21:00
 @ Description: Tout effacer du téléphone, après confirmation.
-->
<script setup lang="ts">
const texts = useWebTexts();
const forget = useForget();
const { success } = useToast();
const asking = ref(false);

/** Efface, puis le dit : à l'écran, presque rien ne change. */
function run(): void {
  forget();
  success(texts.value.forgotten);
}
</script>

<template>
  <LaButton variant="secondary" icon="trash-2" block @click="asking = true">{{ texts.forget }}</LaButton>
  <LaConfirm v-model:open="asking" :title="texts.forgetTitle" :text="texts.forgetText" :confirm-label="texts.forgetConfirm" :done-label="texts.forgotten" :action="run" />
</template>
