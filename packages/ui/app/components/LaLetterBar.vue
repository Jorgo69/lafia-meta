<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:10
 @ Description: Lettres et tons absents du clavier (ɖ, ɔ, ɛ, accents du fon et du yoruba) : un appui les écrit là où est le curseur. Entoure le champ à remplir.
-->
<script setup lang="ts">
/** Lettres de la langue, choisies dans l'admin ; un ton est un accent seul, il se pose sur la lettre d'avant. */
defineProps<{ letters: readonly string[] }>();
const texts = useAdminTexts();
const root = ref<HTMLElement>();
let last: HTMLInputElement | HTMLTextAreaElement | null = null;

/** Retient le dernier champ utilisé : au clavier, appuyer sur une lettre lui prend le curseur. */
function remember(event: FocusEvent): void {
  if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) last = event.target;
}

/** Écrit la lettre à la place du curseur ou du texte choisi. */
function insert(letter: string): void {
  const field = last ?? root.value?.querySelector<HTMLInputElement | HTMLTextAreaElement>('textarea, input');
  if (!field) return;
  field.focus();
  field.setRangeText(letter, field.selectionStart ?? 0, field.selectionEnd ?? 0, 'end');
  // Le champ se met à jour comme si la lettre avait été tapée
  field.dispatchEvent(new Event('input', { bubbles: true }));
}

/** Un accent seul est montré sur un rond, sinon il serait invisible. */
const shown = (letter: string): string => (/^\p{M}/u.test(letter) ? `◌${letter}` : letter);
</script>

<template>
  <div ref="root" class="flex flex-col gap-near" @focusin="remember">
    <slot />
    <div v-if="letters.length > 0" role="group" :aria-label="texts.letters" class="flex flex-wrap gap-near">
      <button v-for="letter in letters" :key="letter" type="button" :class="cn(CHIP, 'min-w-touch rounded-md px-near text-section')" @mousedown.prevent @click="insert(letter)">{{ shown(letter) }}</button>
    </div>
  </div>
</template>
