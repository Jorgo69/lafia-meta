<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Catalogue : choix en lignes, en cartes, cases, interrupteurs, choix court.
-->
<script setup lang="ts">
const WHO = [
  { value: 'me', label: 'Pour moi' },
  { value: 'other', label: 'Pour quelqu\'un d\'autre', hint: 'Un enfant, un parent, un voisin' },
  { value: 'group', label: 'Pour un groupe', disabled: true },
] as const;
const TOPICS = [
  { value: 'police', label: 'Police', icon: 'shield' }, { value: 'rent', label: 'Location', icon: 'key-round' }, { value: 'land', label: 'Terrain', icon: 'map' },
  { value: 'work', label: 'Travail', icon: 'briefcase' }, { value: 'family', label: 'Famille', icon: 'baby' }, { value: 'scam', label: 'Arnaque', icon: 'message-square-warning' },
] as const;
const VIEWS = [{ value: 'list', label: 'Liste', icon: 'menu' }, { value: 'map', label: 'Carte', icon: 'map-pin' }] as const;

const who = ref<string | null>('me');
const topic = ref<string | null>('land');
const witness = ref(true);
const photo = ref(false);
const offline = ref(true);
const large = ref(false);
const view = ref<string>('list');
</script>

<template>
  <DsSection id="choix" title="Choix" hint="Toute la ligne se touche. Un choix fait se voit au fond, au bord et à la marque, jamais à la couleur seule.">
    <div class="grid gap-part desktop:grid-cols-2">
      <LaField label="Lignes : une seule réponse" group bare><LaChoices v-model="who" :options="WHO" /></LaField>
      <LaField label="Cartes : reconnaître sans lire" group bare><LaChoices v-model="topic" :options="TOPICS" cards /></LaField>
      <div>
        <h3 class="mb-near font-bold">Cases : plusieurs réponses</h3>
        <LaCheckbox v-model="witness" label="Quelqu'un a vu la scène" />
        <LaCheckbox v-model="photo" label="J'ai une photo ou un papier" hint="Tu pourras l'ajouter ensuite." />
        <LaCheckbox label="Pas possible ici" disabled />
      </div>
      <div>
        <h3 class="mb-near font-bold">Interrupteurs : appliqué tout de suite</h3>
        <LaSwitch v-model="offline" label="Garder les fiches sans connexion" hint="Environ 3 Mo" />
        <LaSwitch v-model="large" label="Lire à voix haute" />
        <LaSwitch label="Pas possible ici" disabled />
      </div>
      <div>
        <h3 class="mb-near font-bold">Choix court</h3>
        <LaSegmented v-model="view" label="Affichage des résultats" :options="VIEWS" />
      </div>
    </div>
  </DsSection>
</template>
