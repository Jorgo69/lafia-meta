<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 16:30
 @ Description: Morceau d'un contenu qui arrive : une ligne de texte, ou un bloc dont l'appelant donne la taille. Muet : LaLoading annonce le chargement.
-->
<script setup lang="ts">
/** Bloc plein (icône, image) plutôt qu'une ligne de texte. */
withDefaults(defineProps<{ block?: boolean }>(), { block: false });
</script>

<template>
  <span aria-hidden="true" class="animate-breathe" :class="block ? 'block shrink-0 rounded-md bg-skeleton' : 'skeleton-line'" />
</template>
