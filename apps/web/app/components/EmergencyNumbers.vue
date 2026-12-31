<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:30
 @ Description: Panneau rouge des numéros d'urgence, avec le lien vers tous les autres.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 17:55 (écrans, lot B)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 20:10 (écrans, lot D)
-->
<script setup lang="ts">
/** `all` : lien vers la page de tous les numéros. */
withDefaults(defineProps<{ all?: boolean }>(), { all: true });
const site = await useSite();
const texts = useWebTexts();
// Un seul numéro pas encore confirmé suffit pour garder la mention
const unchecked = computed(() => site.value.emergency.numbers.some((item) => !item.checkedOn));
</script>

<template>
  <LaEmergencyPanel :numbers="site.emergency.numbers">
    <LaButton v-if="all" to="/urgences" variant="secondary" block>{{ texts.allNumbers }}</LaButton>
    <p v-if="unchecked" class="text-center text-support">{{ texts.numbersUnconfirmed }}</p>
  </LaEmergencyPanel>
</template>
