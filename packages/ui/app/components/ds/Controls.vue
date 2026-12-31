<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Catalogue : boutons icônes, audio, bascule, liens et SOS.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 17:55 (lot 4 : tailles nommées ; écrans, lot B)
-->
<script setup lang="ts">
import { ActionStatus } from '../../enums/ActionStatus';
import { AudioStatus } from '../../enums/AudioStatus';
import { ButtonVariant } from '../../enums/ButtonVariant';
import type { IconName } from '../../tokens/icons.generated';

const ICON_BUTTONS: { variant: ButtonVariant; name: string; icon: IconName; label: string }[] = [
  { variant: ButtonVariant.Secondary, name: 'Doux', icon: 'share-2', label: 'Partager' },
  { variant: ButtonVariant.Accent, name: 'Actif', icon: 'mic', label: 'Parler' },
  { variant: ButtonVariant.Primary, name: 'Principal', icon: 'search', label: 'Rechercher' },
  { variant: ButtonVariant.Ghost, name: 'Discret', icon: 'x', label: 'Fermer' },
  { variant: ButtonVariant.Brand, name: 'Sur l\'en-tête', icon: 'arrow-left', label: 'Retour' },
];
const STATES = [{}, { 'data-force': 'hover' }, { 'data-force': 'press' }, { 'data-force': 'focus' }, { disabled: true }, { status: ActionStatus.Pending }, { status: ActionStatus.Done }] as const;
const AUDIO = [
  { status: AudioStatus.Idle, name: 'À écouter' }, { status: AudioStatus.Loading, name: 'Chargement' },
  { status: AudioStatus.Playing, name: 'Lecture' }, { status: AudioStatus.Paused, name: 'En pause' },
] as const;
// Numéros relevés dans la presse (liste ARCEP, juin 2026), à confirmer avant le lancement
const NUMBERS = [{ number: '118', label: 'Pompiers' }, { number: '117', label: 'Police' }, { number: '112', label: 'SAMU' }] as const;

const kept = ref(false);
const sos = ref(false);
const audio = ref<AudioStatus>(AudioStatus.Idle);

/** Démonstration : charge un instant, puis alterne lecture et pause. */
function toggleAudio(): void {
  if (audio.value === AudioStatus.Idle) {
    audio.value = AudioStatus.Loading;
    setTimeout(() => { audio.value = AudioStatus.Playing; }, 800);

    return;
  }

  audio.value = audio.value === AudioStatus.Playing ? AudioStatus.Paused : AudioStatus.Playing;
}
</script>

<template>
  <DsSection id="commandes" title="Boutons icônes, audio, liens" hint="De gauche à droite : repos, survol, appui, focus, désactivé, chargement, réussi.">
    <div v-for="item in ICON_BUTTONS" :key="item.variant" class="grid gap-item tablet:grid-cols-named tablet:items-center">
      <h3 class="font-bold">{{ item.name }}</h3>
      <div class="flex flex-wrap gap-inner rounded-lg" :class="{ 'bg-brand p-inner': item.variant === ButtonVariant.Brand }">
        <LaIconButton v-for="(state, index) in STATES" :key="index" v-bind="state" :variant="item.variant" :icon="item.icon" :label="item.label" />
      </div>
    </div>
    <div>
      <h3 class="mb-inner text-section font-bold">Écouter</h3>
      <ul class="flex flex-wrap gap-group">
        <li v-for="item in AUDIO" :key="item.status" class="flex flex-col items-center gap-near text-caption"><LaAudioButton :status="item.status" :progress="0.4" />{{ item.name }}</li>
        <li class="flex flex-col items-center gap-near text-caption" data-demo="audio"><LaAudioButton :status="audio" :progress="0.15" @toggle="toggleAudio" />Essaie</li>
      </ul>
    </div>
    <div data-demo="keep">
      <h3 class="mb-inner text-section font-bold">Garder une fiche</h3>
      <LaToggleButton v-model="kept" off-label="Garder" on-label="Gardée" off-icon="bookmark" on-icon="bookmark-check" />
    </div>
    <div>
      <h3 class="mb-inner text-section font-bold">Liens</h3>
      <p class="max-w-text">Lis d'abord <LaLink to="#boutons">tes droits au travail</LaLink>, puis le texte officiel sur <LaLink to="https://sgg.gouv.bj">le site du gouvernement</LaLink>, ou appelle le <LaLink to="tel:117">117</LaLink>.</p>
    </div>
    <div>
      <h3 class="mb-inner text-section font-bold">SOS</h3>
      <div class="mb-group flex flex-wrap gap-group">
        <LaSosButton v-for="force in ['', 'hover', 'press', 'focus']" :key="force" :model-value="false" :data-force="force || undefined" />
      </div>
      <div class="mb-group max-w-text"><LaList label="Autres numéros"><LaCallRow number="138" label="Aide aux enfants" hint="Un enfant est battu ou en danger" /><LaCallRow number="116" label="Police républicaine" /></LaList></div>
      <!-- Hauteur réservée : les numéros sortent au-dessus, le bouton ne bouge pas -->
      <div class="flex min-h-list max-w-text flex-col justify-end gap-inner" data-demo="sos">
        <LaEmergencyPanel v-if="sos" :numbers="NUMBERS" />
        <div class="flex justify-center"><LaSosButton v-model="sos" /></div>
      </div>
    </div>
  </DsSection>
</template>
