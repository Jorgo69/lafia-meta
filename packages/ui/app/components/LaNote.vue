<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 14:44
 @ Description: Encadré d'une fiche : ce que dit la loi, bon à savoir, attention, danger. Titre et icône suivent la nature.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import { NoteKind } from '../enums/NoteKind';
import type { IconName } from '../tokens/icons.generated';
import { NOTE } from '../utils/surface-class';

const props = withDefaults(defineProps<{ kind: NoteKind; title?: string; level?: 3 | 4 }>(), { title: '', level: 3 });
const texts = useUiTexts();

const FACES: Record<NoteKind, { icon: IconName; text: 'noteLaw' | 'noteTip' | 'noteWarning' | 'noteDanger' }> = {
  [NoteKind.Law]: { icon: 'scale', text: 'noteLaw' },
  [NoteKind.Tip]: { icon: 'lightbulb', text: 'noteTip' },
  [NoteKind.Warning]: { icon: 'triangle-alert', text: 'noteWarning' },
  [NoteKind.Danger]: { icon: 'siren', text: 'noteDanger' },
};
const face = computed(() => FACES[props.kind]);
</script>

<template>
  <div class="flex items-start gap-item rounded-md border-s-edge p-inner" :class="NOTE[kind]">
    <LaIcon :name="face.icon" />
    <div class="min-w-0 flex-1">
      <component :is="`h${level}`" class="font-bold">{{ title || texts[face.text] }}</component>
      <div class="mt-tight flex flex-col gap-near"><slot /></div>
    </div>
  </div>
</template>
