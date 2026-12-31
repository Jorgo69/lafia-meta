<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Groupe de filtres : à plat sur grand écran, derrière un bouton « Filtrer » au téléphone, qui dit combien sont actifs et combien de résultats restent.
-->
<script setup lang="ts">
import { ButtonVariant } from '../enums/ButtonVariant';

defineProps<{
  /** Nombre de filtres actifs. */
  active: number;
  /** Texte du bouton qui ferme le panneau (« Voir 12 pharmacies »). */
  resultLabel: string;
}>();
defineEmits<{ clear: [] }>();

const texts = useUiTexts();
const open = ref(false);
</script>

<template>
  <!-- Les deux formes existent dans la page, le CSS montre la bonne : rien ne saute au chargement -->
  <div class="desktop:hidden">
    <LaButton :variant="ButtonVariant.Secondary" icon="sliders-horizontal" aria-haspopup="dialog" block @click="open = true">
      {{ texts.filter }}<template v-if="active > 0"> · {{ fillText(texts.activeFilters, { count: active }) }}</template>
    </LaButton>
    <LaSheet v-model:open="open" :title="texts.filter">
      <div class="flex flex-col gap-group"><slot /></div>
      <template #actions>
        <LaButton block @click="open = false">{{ resultLabel }}</LaButton>
        <LaButton v-if="active > 0" :variant="ButtonVariant.Ghost" icon="undo-2" block @click="$emit('clear')">{{ texts.clearFilters }}</LaButton>
      </template>
    </LaSheet>
  </div>
  <div class="hidden flex-col gap-stack desktop:flex">
    <slot />
    <div v-if="active > 0"><LaButton :variant="ButtonVariant.Ghost" size="sm" icon="undo-2" @click="$emit('clear')">{{ texts.clearFilters }}</LaButton></div>
  </div>
</template>
