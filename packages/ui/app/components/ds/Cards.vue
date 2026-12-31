<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 14:44
 @ Description: Catalogue : badges, cartes de thème, de fiche et de lieu, listes, avec leurs états et un texte long.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 20:10 (écrans, lot D)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import { BadgeTone } from '../../enums/BadgeTone';
import { ButtonSize } from '../../enums/ButtonSize';
import { ButtonVariant } from '../../enums/ButtonVariant';
import { IllustrationName } from '../../enums/IllustrationName';
import { Tint } from '../../enums/Tint';

const BADGES = [
  { label: '2 min de lecture', tone: BadgeTone.Neutral, icon: 'clock' }, { label: 'Vérifié', tone: BadgeTone.Success, icon: 'circle-check' },
  { label: 'À venir', tone: BadgeTone.Warning, icon: 'clock' }, { label: 'Fermé', tone: BadgeTone.Danger, icon: 'circle-x' }, { label: 'Nouvelle loi', tone: BadgeTone.Info, icon: 'landmark' },
] as const;
const TOPICS = [
  { title: 'Police et justice', hint: '4 fiches', illustration: IllustrationName.Police, tint: Tint.Indigo }, { title: 'Maison et terrain', hint: '4 fiches', illustration: IllustrationName.Home, tint: Tint.Yellow },
  { title: 'Travail', hint: '3 fiches', illustration: IllustrationName.Work, tint: Tint.Green }, { title: 'Famille', hint: '3 fiches', illustration: IllustrationName.Family, tint: Tint.Red },
  { title: 'Arnaques', hint: '3 fiches', illustration: IllustrationName.Scam, tint: Tint.Violet }, { title: 'Santé', hint: 'Bientôt', illustration: IllustrationName.Health, tint: Tint.Green },
] as const;
const STATES = [{ name: 'Repos', force: undefined }, { name: 'Survol', force: 'hover' }, { name: 'Appui', force: 'press' }, { name: 'Focus', force: 'focus' }] as const;
// Lieux inventés, numéros volontairement impossibles à composer
const PLACES = [
  { name: 'Pharmacie d\'exemple', address: 'Quartier d\'exemple, Cotonou', icon: 'pill', tint: Tint.Green, isOpen: true, distance: '350 m', phones: ['01 00 00 00 00'], mapTo: 'https://www.openstreetmap.org' },
  { name: 'Commissariat d\'exemple', address: 'Avenue d\'exemple, en face du grand marché, Parakou', icon: 'shield', tint: Tint.Indigo, isOpen: false, distance: '2,1 km', phones: ['01 00 00 00 00', '01 11 11 11 11'] },
  { name: 'Hôpital d\'exemple', address: 'Horaires inconnus : on ne dit rien', icon: 'hospital', tint: Tint.Red, mapTo: 'https://www.openstreetmap.org' },
] as const;
const kept = ref(false);
</script>

<template>
  <DsSection id="cartes" title="Cartes et listes" hint="Toute la carte se touche. Les boutons posés dessus gardent leur propre action.">
    <div>
      <h3 class="mb-inner text-section font-bold">Badges</h3>
      <ul class="flex flex-wrap gap-near"><li v-for="badge in BADGES" :key="badge.label"><LaBadge v-bind="badge" /></li></ul>
    </div>
    <div data-demo="topics">
      <h3 class="mb-inner text-section font-bold">Cartes de thème</h3>
      <div class="grid grid-cols-2 gap-item desktop:grid-cols-3"><LaTopicCard v-for="topic in TOPICS" :key="topic.title" v-bind="topic" to="#fiche" :level="4" /></div>
    </div>
    <div>
      <h3 class="mb-inner text-section font-bold">Carte de fiche, dans ses états</h3>
      <ul class="grid gap-x-item gap-y-stack tablet:grid-cols-2">
        <li v-for="state in STATES" :key="state.name" class="flex flex-col gap-near text-center text-caption text-muted">
          <LaCard class="text-start" :data-force="state.force" title="Mon propriétaire veut me chasser" hint="Ce qu'il peut faire, et ce qu'il n'a pas le droit de faire" icon="key-round" :tint="Tint.Yellow" to="#fiche" :level="4" />{{ state.name }}
        </li>
      </ul>
    </div>
    <div class="max-w-text" data-demo="card">
      <h3 class="mb-inner text-section font-bold">Essaie : la carte et son bouton</h3>
      <LaCard title="Mon salaire n'est pas payé" hint="Par où commencer, à qui écrire, quels papiers garder" icon="wallet" :tint="Tint.Green" to="#fiche" :level="4">
        <template #badges><LaBadge label="Vérifié" :tone="BadgeTone.Success" icon="circle-check" /><LaBadge label="2 min de lecture" icon="clock" /></template>
        <template #actions><LaToggleButton v-model="kept" off-label="Garder" on-label="Gardée" off-icon="bookmark" on-icon="bookmark-check" /><LaButton icon="share-2" :size="ButtonSize.Small" :variant="ButtonVariant.Ghost">Partager</LaButton></template>
      </LaCard>
    </div>
    <div data-demo="places">
      <h3 class="mb-inner text-section font-bold">Lieux de l'annuaire</h3>
      <div class="grid gap-item tablet:grid-cols-2 desktop:grid-cols-3"><LaPlaceCard v-for="place in PLACES" :key="place.name" v-bind="place" /></div>
    </div>
    <div class="grid gap-group desktop:grid-cols-2">
      <div>
        <h3 class="mb-inner text-section font-bold">Liste qui mène ailleurs</h3>
        <LaList label="Fiches sur la police">
          <LaRow title="La police m'arrête sur la route" hint="Contrôle, papiers, amende" icon="shield" to="#fiche" />
          <LaRow title="Un agent me demande de l'argent" icon="shield" to="#fiche"><LaBadge label="Nouveau" :tone="BadgeTone.Info" /></LaRow>
          <LaRow title="Porter plainte" hint="Au commissariat ou par écrit" icon="file-text" to="#fiche" data-force="focus" />
        </LaList>
      </div>
      <div>
        <h3 class="mb-inner text-section font-bold">Liste simple</h3>
        <LaList label="Codes">
          <LaRow title="Solde du compte" hint="Sans internet"><span class="font-bold">*000#</span></LaRow>
          <LaRow title="Forfaits internet"><span class="font-bold">*000*1#</span></LaRow>
        </LaList>
      </div>
    </div>
  </DsSection>
</template>
