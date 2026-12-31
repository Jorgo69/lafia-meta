<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 14:44
 @ Description: Lien sans dessin : choisit la bonne balise selon l'adresse. Un site externe s'ouvre dans un nouvel onglet ; une adresse douteuse reste un simple texte.
-->
<script setup lang="ts">
import { linkKind, type LinkKind } from '../utils/link-kind';

const props = defineProps<{ to: string }>();
/** L'habillage peut ajouter un signe selon la nature du lien. */
defineSlots<{ default?: (props: { kind: LinkKind }) => unknown }>();
const kind = computed(() => linkKind(props.to));
</script>

<template>
  <a v-if="kind === 'external'" :href="to" target="_blank" rel="noopener noreferrer"><slot :kind="kind" /></a>
  <a v-else-if="kind === 'device'" :href="to"><slot :kind="kind" /></a>
  <NuxtLink v-else-if="kind === 'internal'" :to="to"><slot :kind="kind" /></NuxtLink>
  <span v-else><slot :kind="kind" /></span>
</template>
