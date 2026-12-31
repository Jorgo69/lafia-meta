<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Bouton rond pour écouter un texte. Montre l'étape (à écouter, charge, lecture, pause) et l'avancement autour. La lecture elle-même est menée par l'écran.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
-->
<script setup lang="ts">
import { IconSize } from '../enums/IconSize';
import { AudioStatus } from '../enums/AudioStatus';
import type { IconName } from '../tokens/icons.generated';

const props = withDefaults(defineProps<{
  status?: AudioStatus;
  /** Avancement de 0 à 1. */
  progress?: number;
}>(), { status: AudioStatus.Idle, progress: 0 });

const emit = defineEmits<{ toggle: [] }>();
const texts = useUiTexts();

// Longueur du cercle d'avancement : rayon 33
const RING = 2 * Math.PI * 33;
const started = computed(() => props.status === AudioStatus.Playing || props.status === AudioStatus.Paused);
const dash = computed(() => `${Math.min(Math.max(props.progress, 0), 1) * RING} ${RING}`);

const FACES: Record<AudioStatus, { icon: IconName; text: 'listen' | 'loading' | 'pause' | 'resume' }> = {
  [AudioStatus.Idle]: { icon: 'volume-2', text: 'listen' },
  [AudioStatus.Loading]: { icon: 'loader-circle', text: 'loading' },
  [AudioStatus.Playing]: { icon: 'pause', text: 'pause' },
  [AudioStatus.Paused]: { icon: 'play', text: 'resume' },
};
const face = computed(() => FACES[props.status]);
const loading = computed(() => props.status === AudioStatus.Loading);

/** Demande lecture ou pause ; rien pendant le chargement. */
function onClick(): void {
  if (!loading.value) emit('toggle');
}
</script>

<template>
  <span class="relative inline-grid size-finder place-items-center">
    <svg v-if="started" aria-hidden="true" viewBox="0 0 72 72" class="pointer-events-none absolute inset-0 -rotate-90 fill-none">
      <circle cx="36" cy="36" r="33" stroke-width="5" class="stroke-soft-press" />
      <circle cx="36" cy="36" r="33" stroke-width="5" stroke-linecap="round" class="stroke-link" :stroke-dasharray="dash" />
    </svg>
    <button
      type="button"
      :aria-label="texts[face.text]"
      :title="texts[face.text]"
      :aria-busy="loading || undefined"
      class="grid size-control place-items-center rounded-full bg-accent text-on-accent outline-focus transition-[background-color,transform] duration-fast ease-out hov:bg-accent-hover foc:outline-halo foc:outline-offset-halo foc:outline-solid press:scale-press-round press:bg-accent-press aria-busy:cursor-progress"
      @click="onClick"
    >
      <LaIcon :name="face.icon" :size="IconSize.Large" :class="{ 'animate-spin': loading }" />
    </button>
  </span>
</template>
