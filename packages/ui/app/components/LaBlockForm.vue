<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:10
 @ Description: Formulaire d'un bloc : montre les champs de sa nature, et rend un bloc neuf à chaque changement.
-->
<script setup lang="ts">
import { BlockKind } from '../enums/BlockKind';
import { InputKind } from '../enums/InputKind';
import { NoteKind } from '../enums/NoteKind';
import type { Block } from '../utils/blocks';
import type { ChoiceOption } from '../utils/choice-option';

const block = defineModel<Block>({ required: true });
const texts = useAdminTexts();
const ui = useUiTexts();

const NOTES = computed<ChoiceOption<NoteKind>[]>(() => [
  { value: NoteKind.Law, label: ui.value.noteLaw, icon: 'scale' }, { value: NoteKind.Tip, label: ui.value.noteTip, icon: 'lightbulb' },
  { value: NoteKind.Warning, label: ui.value.noteWarning, icon: 'triangle-alert' }, { value: NoteKind.Danger, label: ui.value.noteDanger, icon: 'siren' },
]);

/** Change une partie du bloc ; les champs affichés sont ceux de sa nature, le type est donc respecté. */
function patch(change: object): void {
  block.value = { ...block.value, ...change } as Block;
}
</script>

<template>
  <div class="flex flex-col gap-near">
    <template v-if="block.kind === BlockKind.Text">
      <LaField :label="texts.title" optional><LaInput :model-value="block.title" @update:model-value="patch({ title: $event })" /></LaField>
      <LaField :label="texts.text"><LaTextarea :model-value="block.text" @update:model-value="patch({ text: $event })" /></LaField>
    </template>

    <template v-else-if="block.kind === BlockKind.Steps">
      <LaField :label="texts.title" optional><LaInput :model-value="block.title" @update:model-value="patch({ title: $event })" /></LaField>
      <LaItemsEditor :model-value="block.steps" :name="texts.step" :create="() => ({ title: '', text: '' })" @update:model-value="patch({ steps: $event })">
        <template #default="{ item, label, update }">
          <LaField :label="texts.title"><LaInput :model-value="item.title" :aria-label="`${label}, ${texts.title}`" @update:model-value="update({ ...item, title: $event })" /></LaField>
          <LaField :label="texts.text" optional><LaTextarea :model-value="item.text" @update:model-value="update({ ...item, text: $event })" /></LaField>
        </template>
      </LaItemsEditor>
    </template>

    <template v-else-if="block.kind === BlockKind.Note">
      <LaField :label="texts.noteKind" group bare><LaSegmented :model-value="block.note" :label="texts.noteKind" :options="NOTES" @update:model-value="patch({ note: $event })" /></LaField>
      <LaField :label="texts.title" optional><LaInput :model-value="block.title" @update:model-value="patch({ title: $event })" /></LaField>
      <LaField :label="texts.text"><LaTextarea :model-value="block.text" @update:model-value="patch({ text: $event })" /></LaField>
    </template>

    <template v-else-if="block.kind === BlockKind.DoDont">
      <LaItemsEditor :model-value="block.dos" :name="texts.toDoItem" :create="() => ''" @update:model-value="patch({ dos: $event })">
        <template #default="{ item, label, update }"><LaField :label="label" hide-label><LaInput :model-value="item" @update:model-value="update($event)" /></LaField></template>
      </LaItemsEditor>
      <LaItemsEditor :model-value="block.donts" :name="texts.toAvoidItem" :create="() => ''" @update:model-value="patch({ donts: $event })">
        <template #default="{ item, label, update }"><LaField :label="label" hide-label><LaInput :model-value="item" @update:model-value="update($event)" /></LaField></template>
      </LaItemsEditor>
    </template>

    <LaItemsEditor v-else-if="block.kind === BlockKind.Facts" :model-value="block.facts" :name="texts.fact" :create="() => ({ value: '', label: '' })" @update:model-value="patch({ facts: $event })">
      <template #default="{ item, update }">
        <LaField :label="texts.factValue"><LaInput :model-value="item.value" @update:model-value="update({ ...item, value: $event })" /></LaField>
        <LaField :label="texts.factLabel"><LaInput :model-value="item.label" @update:model-value="update({ ...item, label: $event })" /></LaField>
      </template>
    </LaItemsEditor>

    <template v-else-if="block.kind === BlockKind.Question">
      <LaField :label="texts.question"><LaInput :model-value="block.title" @update:model-value="patch({ title: $event })" /></LaField>
      <LaField :label="texts.answer"><LaTextarea :model-value="block.text" @update:model-value="patch({ text: $event })" /></LaField>
    </template>

    <template v-else-if="block.kind === BlockKind.Call">
      <LaField :label="texts.phone"><LaInput :model-value="block.number" :kind="InputKind.Digits" @update:model-value="patch({ number: $event })" /></LaField>
      <LaField :label="texts.service"><LaInput :model-value="block.label" @update:model-value="patch({ label: $event })" /></LaField>
    </template>

    <template v-else>
      <LaField :label="texts.sourceTitle"><LaInput :model-value="block.title" @update:model-value="patch({ title: $event })" /></LaField>
      <LaField :label="texts.reference" optional><LaInput :model-value="block.reference" @update:model-value="patch({ reference: $event })" /></LaField>
      <LaField :label="texts.link" optional><LaInput :model-value="block.to" :kind="InputKind.Url" @update:model-value="patch({ to: $event })" /></LaField>
      <LaField :label="texts.checkedOn" optional><LaInput :model-value="block.checkedOn" :kind="InputKind.Date" @update:model-value="patch({ checkedOn: $event })" /></LaField>
    </template>
  </div>
</template>
