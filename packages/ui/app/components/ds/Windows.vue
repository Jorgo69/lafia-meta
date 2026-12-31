<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 16:30
 @ Description: Catalogue : messages fixes et passagers, panneau et demande de confirmation.
-->
<script setup lang="ts">
import { ButtonVariant } from '../../enums/ButtonVariant';
import { MessageTone } from '../../enums/MessageTone';

const MESSAGES = [
  { tone: MessageTone.Success, title: 'Ta demande est envoyée.' }, { tone: MessageTone.Info, title: 'Cette fiche a changé', text: 'Un délai a été corrigé le 31 décembre.' },
  { tone: MessageTone.Warning, title: 'Cette liste date de trois jours.' }, { tone: MessageTone.Danger, title: 'Pas envoyé. Vérifie ta connexion.' },
] as const;
const { success, info, error, push } = useToast();
const sheet = ref(false);
const asking = ref(false);
const kept = ref(true);
let attempts = 0;

/** Retire tout de suite, et laisse revenir en arrière. */
function removeWithUndo(): void {
  push({ tone: MessageTone.Success, title: 'Fiche retirée.', action: { label: 'Annuler', run: () => info('La fiche est revenue.') } });
}

/** Rate une fois, puis réussit : la fenêtre reste ouverte entre les deux. */
async function remove(): Promise<void> {
  await new Promise<void>((resolve) => { setTimeout(resolve, 900); });
  attempts++;
  if (attempts % 2 === 1) throw new Error('Coupure simulée');
  kept.value = false;
  success('Tes fiches gardées sont effacées.');
}
</script>

<template>
  <DsSection id="messages" title="Messages et fenêtres" hint="Une réussite part toute seule ; une erreur reste jusqu'à ce qu'on la ferme. Ce qui se rattrape propose « Annuler » ; seul ce qui ne se rattrape pas demande confirmation.">
    <div>
      <h3 class="mb-inner text-section font-bold">Messages dans la page</h3>
      <div class="grid gap-item desktop:grid-cols-2"><LaMessage v-for="message in MESSAGES" :key="message.title" v-bind="message" /></div>
    </div>
    <div data-demo="toasts">
      <h3 class="mb-inner text-section font-bold">Essaie : messages passagers</h3>
      <div class="flex flex-wrap gap-near">
        <LaButton :variant="ButtonVariant.Secondary" @click="success('Lien copié.')">Réussite</LaButton>
        <LaButton :variant="ButtonVariant.Secondary" @click="info('Une nouvelle loi vient de sortir.')">À savoir</LaButton>
        <LaButton :variant="ButtonVariant.Secondary" @click="error('Ça n\'a pas marché. Vérifie ta connexion.')">Erreur</LaButton>
        <LaButton :variant="ButtonVariant.Secondary" @click="removeWithUndo">Avec « Annuler »</LaButton>
      </div>
    </div>
    <div class="grid gap-group desktop:grid-cols-2">
      <div data-demo="sheet">
        <h3 class="mb-tight text-section font-bold">Essaie : un panneau</h3>
        <p class="mb-inner text-support text-muted">Au téléphone, tire-le vers le bas ou appuie sur Retour pour le fermer.</p>
        <LaButton icon="share-2" aria-haspopup="dialog" @click="sheet = true">Partager cette fiche</LaButton>
        <LaSheet v-model:open="sheet" title="Partager cette fiche">
          <div class="flex flex-col gap-item">
            <p>Mon propriétaire veut me chasser</p>
            <LaLink to="#cartes">Voir les autres fiches</LaLink>
          </div>
          <template #actions><LaButton icon="copy" block @click="sheet = false; success('Lien copié.')">Copier le lien</LaButton></template>
        </LaSheet>
      </div>
      <div data-demo="confirm">
        <h3 class="mb-tight text-section font-bold">Essaie : une confirmation</h3>
        <p class="mb-inner text-support text-muted">Le premier essai rate : la fenêtre reste ouverte pour réessayer.</p>
        <LaButton icon="trash-2" :variant="ButtonVariant.Delete" aria-haspopup="dialog" @click="asking = true">Effacer mes fiches gardées</LaButton>
        <p class="mt-near text-support text-muted">Fiches gardées : <output data-kept>{{ kept ? 4 : 0 }}</output></p>
        <LaConfirm v-model:open="asking" title="Effacer tes 4 fiches gardées ?" text="Elles disparaîtront de ce téléphone. Tu ne pourras pas revenir en arrière." confirm-label="Tout effacer" done-label="Effacé" :action="remove" />
      </div>
    </div>
  </DsSection>
</template>
