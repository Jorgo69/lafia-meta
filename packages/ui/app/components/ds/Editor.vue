<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:10
 @ Description: Catalogue de l'admin : une fiche en cours d'écriture, son aperçu à côté, enregistrer et publier.
-->
<script setup lang="ts">
import { BlockKind } from '../../enums/BlockKind';
import { NoteKind } from '../../enums/NoteKind';
import { WorkStatus } from '../../enums/WorkStatus';
import type { Block } from '../../utils/blocks';

/** Fiche d'essai : pas un texte juridique vérifié, et volontairement sans source pour montrer le blocage. */
const START: Block[] = [
  { id: 'b1', kind: BlockKind.Steps, title: 'Quoi faire', steps: [{ title: 'Reste calme', text: 'Garde tes mains visibles.' }, { title: 'Demande la raison du contrôle', text: '' }] },
  { id: 'b2', kind: BlockKind.Note, note: NoteKind.Law, title: 'Ce que dit la loi', text: 'Texte d\'exemple, à remplacer par le vrai article.' },
  { id: 'b3', kind: BlockKind.DoDont, dos: ['Montre tes papiers'], donts: ['Ne donne pas d\'argent sans reçu'] },
];
const texts = useAdminTexts();
const blocks = ref<Block[]>(START);
const saved = ref(JSON.stringify(START));
const status = ref<WorkStatus>(WorkStatus.Draft);
const dirty = computed(() => JSON.stringify(blocks.value) !== saved.value);
const blocked = computed(() => {
  const issue = publishIssue(blocks.value);

  return issue === null ? '' : { empty: texts.value.issueEmpty, incomplete: texts.value.issueIncomplete, noSource: texts.value.issueNoSource }[issue];
});

/** Enregistrement simulé, le temps d'un aller-retour. */
async function save(): Promise<void> {
  const sent = JSON.stringify(blocks.value);
  await new Promise<void>((resolve) => { setTimeout(resolve, 600); });
  // Ce qui a été écrit pendant l'envoi reste « pas encore enregistré »
  saved.value = sent;
}

/** Publier enregistre d'abord : ce qui sort est ce qu'on voit. */
async function publish(): Promise<void> {
  await save();
  status.value = WorkStatus.Published;
}
</script>

<template>
  <DsSection id="editeur" title="Éditeur de fiche" hint="Des blocs tout faits, dans l'ordre voulu. À côté, ce que les visiteurs verront. Une fiche qui cite la loi ne sort pas sans sa source.">
    <div class="flex flex-col gap-stack" data-demo="editor">
      <div class="grid items-start gap-group desktop:grid-cols-2">
        <div class="flex min-w-0 flex-col gap-inner"><h3 class="text-section font-bold">Blocs</h3><LaBlockEditor v-model="blocks" /></div>
        <div class="flex min-w-0 flex-col gap-inner desktop:sticky desktop:top-stack">
          <h3 class="text-section font-bold">Aperçu</h3>
          <div class="stroke-surface flex flex-col gap-stack rounded-xl bg-page p-inner" data-demo="preview"><LaBlockView v-for="block in blocks" :key="block.id" :block="block" :level="3" /></div>
        </div>
      </div>
      <LaSaveBar :status="status" :dirty="dirty" :blocked="blocked" :save="save" :publish="publish" />
    </div>
  </DsSection>
</template>
