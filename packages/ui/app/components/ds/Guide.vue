<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 14:44
 @ Description: Catalogue : une fiche complète, assemblée avec les blocs que l'admin proposera. Texte d'exemple, sans valeur juridique.
-->
<script setup lang="ts">
import { AudioStatus } from '../../enums/AudioStatus';
import { BadgeTone } from '../../enums/BadgeTone';
import { ButtonSize } from '../../enums/ButtonSize';
import { ButtonVariant } from '../../enums/ButtonVariant';
import { NoteKind } from '../../enums/NoteKind';

const STEPS = [
  { title: 'Garde ton calme', text: 'Reste poli. Ne signe rien sous la pression.' },
  { title: 'Demande un écrit', text: 'Une demande dite de vive voix ne laisse aucune trace. Demande la raison et la date sur papier.' },
  { title: 'Rassemble tes preuves', text: 'Contrat, reçus, messages. Prends-les en photo.' },
  { title: 'Fais-toi aider' },
] as const;
const FACTS = [{ value: '2 min', label: 'pour lire ou écouter', icon: 'clock' }, { value: '4', label: 'étapes à suivre', icon: 'file-text' }, { value: '0 F', label: 'pour t\'informer', icon: 'wallet' }] as const;
const current = ref(-1);

/** Écoute simulée : chaque appui passe à l'étape suivante, puis s'arrête. */
function listen(): void {
  current.value = current.value === STEPS.length - 1 ? -1 : current.value + 1;
}
</script>

<template>
  <DsSection id="fiche" title="Une fiche, bloc par bloc" hint="Texte d'exemple, sans valeur juridique. Chaque bloc se remplira et se déplacera dans l'admin.">
    <article class="flex max-w-text flex-col gap-group" data-demo="guide">
      <div class="flex items-center justify-between gap-item">
        <div>
          <h3 class="text-title font-bold">Mon propriétaire veut me chasser</h3>
          <div class="mt-near flex flex-wrap gap-near"><LaBadge label="Vérifié" :tone="BadgeTone.Success" icon="circle-check" /><LaBadge label="Location" icon="key-round" /></div>
        </div>
        <LaAudioButton :status="current < 0 ? AudioStatus.Idle : AudioStatus.Playing" :progress="(current + 1) / STEPS.length" @toggle="listen" />
      </div>
      <LaFacts :facts="FACTS" />
      <section class="flex flex-col gap-stack">
        <h3 class="text-section font-bold">Que faire maintenant ?</h3>
        <LaSteps :steps="STEPS" :current="current" :level="4">
          <template #step="{ index }"><LaButton v-if="index === 3" to="#cartes" icon="map-pin" :size="ButtonSize.Small" :variant="ButtonVariant.Secondary">Trouver de l'aide près de moi</LaButton></template>
        </LaSteps>
      </section>
      <section class="flex flex-col gap-item">
        <h3 class="text-section font-bold">À savoir</h3>
        <LaNote :kind="NoteKind.Law" :level="4"><p>Ici, la règle en une ou deux phrases simples, relue par une personne avant d'être publiée.</p></LaNote>
        <LaNote :kind="NoteKind.Tip" :level="4"><p>Garde une copie de chaque papier chez quelqu'un de confiance.</p></LaNote>
        <LaNote :kind="NoteKind.Warning" :level="4"><p>Ne paie jamais sans reçu.</p></LaNote>
        <LaNote :kind="NoteKind.Danger" title="On te menace ?" :level="4"><p>Mets-toi à l'abri d'abord. Appelle ensuite.</p></LaNote>
      </section>
      <LaDoDont :level="4" :dos="['Demander un écrit', 'Garder les reçus']" :donts="['Partir sans rien dire', 'Signer sans lire']" />
      <section class="flex flex-col gap-item">
        <h3 class="text-section font-bold">Questions fréquentes</h3>
        <LaDisclosure title="Et si je n'ai pas de contrat écrit ?"><p>Ici, la réponse en quelques lignes, avec un <LaLink to="#champs">lien vers une autre fiche</LaLink> si besoin.</p></LaDisclosure>
        <LaDisclosure title="Est-ce qu'il peut couper l'eau ou le courant pour me faire partir plus vite ?"><p>Ici, la réponse en quelques lignes.</p></LaDisclosure>
      </section>
      <section class="flex flex-col gap-item">
        <h3 class="text-section font-bold">D'où ça vient</h3>
        <LaSource title="Titre du texte officiel" reference="Article d'exemple" to="https://sgg.gouv.bj" checked-on="2026-12-31" />
        <LaSource title="Texte pas encore relu" />
      </section>
    </article>
  </DsSection>
</template>
