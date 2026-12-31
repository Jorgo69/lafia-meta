<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:00
 @ Description: Catalogue : le cadre d'un écran, essayé dans un vrai téléphone de 360 px ou en grand.
-->
<script setup lang="ts">
import { ButtonVariant } from '../../enums/ButtonVariant';
</script>

<template>
  <DsSection id="navigation" title="Navigation" hint="Barre du bas au téléphone, menu à gauche sur grand écran : les mêmes entrées, choisies dans l'admin. Le rond jaune dit où tu es.">
    <div class="flex flex-col gap-group desktop:flex-row desktop:items-start">
      <div class="flex max-w-text flex-1 flex-col items-start gap-inner">
        <h3 class="text-section font-bold">Essaie dans le téléphone</h3>
        <p>Change de page, ouvre une fiche, reviens avec la flèche. Touche l'entrée allumée pour remonter en haut.</p>
        <p class="text-muted">Sur un ordinateur, ouvre l'écran en grand pour voir le menu à gauche.</p>
        <LaButton to="/essai" icon="external-link" :variant="ButtonVariant.Secondary">Ouvrir en grand</LaButton>
      </div>
      <iframe src="/essai" title="Écran d'essai au téléphone" loading="lazy" class="h-phone w-full max-w-phone rounded-xl border-edge border-nav" />
    </div>
  </DsSection>
</template>
