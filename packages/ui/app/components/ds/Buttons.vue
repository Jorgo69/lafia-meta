<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Catalogue : chaque bouton dans tous ses états, tailles, texte long, puis de vraies actions à essayer.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (vrai champ LaInput ; lot 4 : tailles nommées)
-->
<script setup lang="ts">
import { ActionStatus } from '../../enums/ActionStatus';
import { ButtonSize } from '../../enums/ButtonSize';
import { ButtonVariant } from '../../enums/ButtonVariant';
import type { IconName } from '../../tokens/icons.generated';

const VARIANTS: { variant: ButtonVariant; name: string; icon: IconName; label: string; done: string }[] = [
  { variant: ButtonVariant.Primary, name: 'Principal', icon: 'send', label: 'Envoyer', done: 'Envoyé' },
  { variant: ButtonVariant.Accent, name: 'Fort', icon: 'download', label: 'Installer', done: 'Installé' },
  { variant: ButtonVariant.Secondary, name: 'Secondaire', icon: 'copy', label: 'Copier', done: 'Copié' },
  { variant: ButtonVariant.Ghost, name: 'Discret', icon: 'bookmark', label: 'Garder', done: 'Gardé' },
  { variant: ButtonVariant.Delete, name: 'Supprimer', icon: 'trash-2', label: 'Retirer', done: 'Retiré' },
];
/** États figés par `data-force`, impossibles à voir tous à la fois autrement. */
const STATES = [
  { name: 'Repos', props: {} },
  { name: 'Survol', props: { 'data-force': 'hover' } },
  { name: 'Appui', props: { 'data-force': 'press' } },
  { name: 'Focus', props: { 'data-force': 'focus' } },
  { name: 'Désactivé', props: { disabled: true } },
  { name: 'Chargement', props: { status: ActionStatus.Pending } },
  { name: 'Réussi', props: { status: ActionStatus.Done } },
] as const;

const question = ref('');
const sent = ref(0);
let attempts = 0;

/** Attente de démonstration, comme un appel à l'API. */
const wait = (ms: number) => new Promise<void>((resolve) => { setTimeout(resolve, ms); });

/** Échoue une fois sur deux, pour montrer le message et « Réessayer ». */
async function sendWithCut(): Promise<void> {
  await wait(1200);
  attempts++;
  if (attempts % 2 === 1) throw new Error('Coupure simulée');
  sent.value++;
}
</script>

<template>
  <DsSection id="boutons" title="Boutons" hint="Un seul bouton principal par écran. En attente, le bouton garde sa taille et son texte ; un second appui ne fait rien.">
    <div v-for="item in VARIANTS" :key="item.variant" :data-variant="item.variant">
      <h3 class="mb-inner text-section font-bold">{{ item.name }}</h3>
      <ul class="grid grid-cols-2 gap-x-item gap-y-stack tablet:grid-cols-4 desktop:grid-cols-7">
        <li v-for="state in STATES" :key="state.name" class="flex flex-col gap-near text-center text-caption text-muted">
          <LaButton v-bind="state.props" :variant="item.variant" :icon="item.icon" block>{{ state.name === 'Réussi' ? item.done : item.label }}</LaButton>{{ state.name }}
        </li>
      </ul>
    </div>
    <div data-variant="emergency">
      <h3 class="mb-tight text-section font-bold">Urgence</h3>
      <p class="mb-inner text-support text-muted">Jamais désactivé, jamais en attente : l'appel part tout de suite, même hors ligne.</p>
      <ul class="grid grid-cols-2 gap-x-item gap-y-stack tablet:grid-cols-4">
        <li v-for="state in STATES.slice(0, 4)" :key="state.name" class="flex flex-col gap-near text-center text-caption text-muted">
          <LaButton v-bind="state.props" :variant="ButtonVariant.Emergency" icon="phone" block>Appeler</LaButton>{{ state.name }}
        </li>
      </ul>
    </div>
    <div>
      <h3 class="mb-inner text-section font-bold">Tailles et texte long</h3>
      <div class="flex flex-wrap items-center gap-inner">
        <LaButton :size="ButtonSize.Small" icon="send">44, dans une carte</LaButton>
        <LaButton icon="send">56, courant</LaButton>
        <LaButton :size="ButtonSize.Large" :variant="ButtonVariant.Emergency" icon="phone">64, urgence</LaButton>
        <div class="w-narrow"><LaButton icon="download" block>Enregistrer cette fiche pour la lire sans connexion</LaButton></div>
      </div>
    </div>
    <div class="grid gap-group desktop:grid-cols-3">
      <div data-demo="share">
        <h3 class="mb-inner text-section font-bold">Essaie : partager</h3>
        <LaActionButton label="Partager la fiche" done-label="Lien copié" icon="share-2" :variant="ButtonVariant.Secondary" :action="() => wait(1000)" />
      </div>
      <div data-demo="cut">
        <h3 class="mb-inner text-section font-bold">Essaie : le réseau coupe</h3>
        <LaActionButton label="Envoyer" done-label="Envoyé" icon="send" fail-text="Pas envoyé. Vérifie ta connexion." :action="sendWithCut" />
        <p class="mt-near text-support text-muted">Envois réussis : <output data-sent>{{ sent }}</output></p>
      </div>
      <div data-demo="reason">
        <h3 class="mb-inner text-section font-bold">Essaie : avec la raison</h3>
        <LaField label="Ta question" bare class="mb-inner"><LaInput v-model="question" /></LaField>
        <LaActionButton label="Chercher" done-label="Trouvé" icon="search" :disabled-reason="question.trim() ? '' : 'Écris d\'abord ta question.'" :action="() => wait(800)" />
      </div>
    </div>
  </DsSection>
</template>
