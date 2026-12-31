<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 16:30
 @ Description: Catalogue : chargement, rien à montrer, erreur et hors ligne, avec de vrais passages de l'un à l'autre.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 17:00 (lot 6 : navigation)
-->
<script setup lang="ts">
import { ButtonVariant } from '../../enums/ButtonVariant';
import { ErrorKind } from '../../enums/ErrorKind';
import { LoadingKind } from '../../enums/LoadingKind';
import { Tint } from '../../enums/Tint';

const KINDS = [{ value: LoadingKind.Rows, label: 'Liste' }, { value: LoadingKind.Cards, label: 'Cartes' }, { value: LoadingKind.Guide, label: 'Fiche' }] as const;
const ERRORS = [ErrorKind.Offline, ErrorKind.NotFound, ErrorKind.Busy, ErrorKind.Server] as const;
const ROWS = [{ title: 'Garde à vue', hint: 'Tes droits' }, { title: 'Porter plainte', hint: 'Où aller' }, { title: 'Salaire impayé', hint: 'Par où commencer' }] as const;
const kind = ref<LoadingKind>(LoadingKind.Rows);
const loaded = ref(false);
const arrived = ref(false);
const connected = ref(true);
let attempts = 0;

/** Premier essai raté, second réussi : montre les deux issues de « Réessayer ». */
async function reload(): Promise<void> {
  await new Promise<void>((resolve) => { setTimeout(resolve, 900); });
  attempts++;
  if (attempts % 2 === 1) throw new Error('Coupure simulée');
  arrived.value = true;
}
</script>

<template>
  <DsSection id="attente" title="Attente, vide, erreur, hors ligne" hint="On dit toujours ce qui se passe et quoi faire. Jamais d'écran blanc, jamais de code technique.">
    <div class="flex flex-col gap-inner" data-demo="loading">
      <h3 class="text-section font-bold">Essaie : le contenu arrive sans rien faire sauter</h3>
      <div class="flex flex-wrap items-center gap-item">
        <LaSegmented v-model="kind" label="Contenu attendu" :options="KINDS" />
        <LaButton v-if="kind === LoadingKind.Rows" :variant="ButtonVariant.Secondary" @click="loaded = !loaded">{{ loaded ? 'Recharger' : 'Faire arriver la liste' }}</LaButton>
      </div>
      <LaList v-if="kind === LoadingKind.Rows && loaded" label="Fiches arrivées"><LaRow v-for="row in ROWS" :key="row.title" v-bind="row" icon="scale" to="#fiche" /></LaList>
      <LaLoading v-else :key="kind" :kind="kind" />
    </div>
    <div data-demo="empty">
      <h3 class="mb-inner text-section font-bold">Rien à montrer</h3>
      <div class="grid gap-group desktop:grid-cols-2">
        <LaEmpty title="Aucune fiche gardée" text="Touche « Garder » sur une fiche : tu la retrouveras ici, même sans internet." icon="bookmark" :level="4">
          <template #actions><LaButton to="#fiche" icon="scale" block>Voir les fiches</LaButton></template>
        </LaEmpty>
        <LaEmpty title="Aucune pharmacie de garde trouvée ici" text="Essaie une commune voisine." icon="pill" :tint="Tint.Yellow" :level="4" />
      </div>
    </div>
    <div data-demo="errors">
      <h3 class="mb-inner text-section font-bold">Les quatre situations d'erreur</h3>
      <div class="grid gap-group tablet:grid-cols-2">
        <LaError v-for="error in ERRORS" :key="error" :kind="error" :level="4" />
      </div>
    </div>
    <div data-demo="retry">
      <h3 class="mb-inner text-section font-bold">Essaie : réessayer (le premier essai rate, le second marche)</h3>
      <LaError v-if="!arrived" :kind="ErrorKind.Server" title="La liste n'est pas arrivée" :retry="reload" :level="4" />
      <div v-else class="flex flex-col items-start gap-inner"><LaMessage tone="success" title="La liste est arrivée." /><LaButton :variant="ButtonVariant.Secondary" @click="arrived = false">Recommencer</LaButton></div>
    </div>
    <div class="flex max-w-text flex-col gap-inner" data-demo="offline">
      <h3 class="text-section font-bold">Essaie : couper internet</h3>
      <LaSwitch v-model="connected" label="Connexion" />
      <LaOfflineBar :online="connected" saved-on="2026-12-31" />
    </div>
  </DsSection>
</template>
