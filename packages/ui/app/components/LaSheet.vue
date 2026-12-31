<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Panneau : monte du bas au téléphone, se place au centre au-delà. Titre lu ; Échap, un appui dehors, le bouton Retour ou un glissement vers le bas ferme ; le curseur revient d'où il vient.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 16:30 (lot 4 : tailles nommées ; lot 5 : retours et fenêtres)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import { DialogClose, DialogContent, DialogOverlay, DialogPortal, DialogRoot, DialogTitle } from 'reka-ui';
import { VEIL, WINDOW } from '../utils/surface-class';

defineProps<{ title: string }>();
const open = defineModel<boolean>('open', { required: true });
const texts = useUiTexts();
useBackClose(open);
const swipe = useSwipeClose(() => { open.value = false; });
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogPortal>
      <DialogOverlay :class="VEIL" />
      <DialogContent :aria-describedby="undefined" :class="WINDOW">
        <!-- touch-none : le geste tire le panneau, il ne fait pas défiler la page -->
        <header
          class="touch-none border-b border-line select-none tablet:touch-auto"
          @pointerdown="swipe.onPointerdown"
          @pointermove="swipe.onPointermove"
          @pointerup="swipe.onPointerup"
          @pointercancel="swipe.onPointercancel"
        >
          <span data-handle aria-hidden="true" class="mx-auto mt-near block h-tight w-handle rounded-full bg-line-strong tablet:hidden" />
          <div class="flex items-center justify-between gap-near py-near pe-near ps-inner">
            <DialogTitle class="text-section font-bold">{{ title }}</DialogTitle>
            <DialogClose as-child><LaIconButton icon="x" :label="texts.close" /></DialogClose>
          </div>
        </header>
        <div class="min-h-0 flex-1 overflow-y-auto p-inner"><slot /></div>
        <footer v-if="$slots.actions" class="flex flex-col gap-near border-t border-line p-inner pb-safe"><slot name="actions" /></footer>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
