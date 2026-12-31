<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:10
 @ Description: Catalogue de l'admin : textes à traduire en fon, avec les quatre états, les lettres et l'avancement.
-->
<script setup lang="ts">
import { WorkStatus } from '../../enums/WorkStatus';

/** En vrai, les lettres viennent de la langue réglée dans l'admin. */
const FON = ['ɖ', 'ɔ', 'ɛ', 'Ɖ', 'Ɔ', 'Ɛ', '\u0301', '\u0300', '\u030C', '\u0302'];
/** Textes d'essai : ce n'est pas du fon, les vraies traductions viendront de traducteurs. */
const items = ref([
  { id: 'title', label: 'Accueil, titre', source: 'Que se passe-t-il ?', text: '', status: WorkStatus.Missing as WorkStatus },
  { id: 'call', label: 'Accueil, bouton SOS', source: 'Appeler les secours', text: 'Essai : ɖ ɔ ɛ', status: WorkStatus.Stale as WorkStatus },
  { id: 'offline', label: 'Bandeau hors ligne', source: 'Pas d\'internet. Les numéros marchent quand même.', text: 'Essai : ɔ́ ɛ̀', status: WorkStatus.Valid as WorkStatus },
]);
const done = computed(() => items.value.filter((item) => item.status === WorkStatus.Valid).length);

/** Toucher une traduction la remet en brouillon : elle devra être validée de nouveau. */
function write(item: (typeof items.value)[number], text: string): void {
  item.text = text;
  item.status = text.trim() ? WorkStatus.Draft : WorkStatus.Missing;
}

/** Validation simulée, le temps d'un aller-retour. */
async function validate(item: (typeof items.value)[number]): Promise<void> {
  await new Promise<void>((resolve) => { setTimeout(resolve, 400); });
  item.status = WorkStatus.Valid;
}
</script>

<template>
  <DsSection id="traductions" title="Traductions" hint="L'original et la traduction côte à côte. Un texte sans traduction s'affiche en français. Si l'original change, la traduction est à revoir.">
    <div class="flex flex-col gap-stack" data-demo="translations">
      <LaProgress label="Fon" :value="done" :max="items.length" />
      <LaTranslation v-for="item in items" :key="item.id" :label="item.label" :source="item.source" language="fon" code="fon" :status="item.status" :letters="FON" :model-value="item.text" :validate="() => validate(item)" @update:model-value="write(item, $event)" />
    </div>
  </DsSection>
</template>
