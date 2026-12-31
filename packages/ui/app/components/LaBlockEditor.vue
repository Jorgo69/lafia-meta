<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:10
 @ Description: Éditeur d'une fiche : ses blocs dans l'ordre. On les tire par la poignée ou on les monte, on les copie, on les retire (avec « Annuler »), un seul ouvert à la fois.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import { BlockKind } from '../enums/BlockKind';
import { BadgeTone } from '../enums/BadgeTone';
import { MessageTone } from '../enums/MessageTone';
import type { IconName } from '../tokens/icons.generated';
import { blockComplete, blockSummary, createBlock, type Block } from '../utils/blocks';
import { SURFACE } from '../utils/surface-class';

const blocks = defineModel<Block[]>({ required: true });
const texts = useAdminTexts();
const ui = useUiTexts();
const { push } = useToast();

const ICONS: Record<BlockKind, IconName> = {
  [BlockKind.Text]: 'file-text', [BlockKind.Steps]: 'list-ordered', [BlockKind.Note]: 'scale', [BlockKind.DoDont]: 'circle-check',
  [BlockKind.Facts]: 'hash', [BlockKind.Question]: 'circle-question-mark', [BlockKind.Call]: 'phone', [BlockKind.Source]: 'landmark',
};
const list = ref<HTMLElement | null>(null);
const opened = ref('');
const adding = ref(false);
const announced = ref('');
const name = (block: Block): string => texts.value.blocks[block.kind].name;

/** Change un bloc de place et le dit aux lecteurs d'écran. */
function move(from: number, to: number): void {
  const block = blocks.value[from];
  if (!block || to < 0 || to >= blocks.value.length) return;
  blocks.value = moveItem(blocks.value, from, to);
  announced.value = fillText(texts.value.moved, { name: name(block), place: to + 1, total: blocks.value.length });
}
const { dragging, start } = useReorder(list, move);

/** Bouton Monter ou Descendre : le curseur suit le bloc, que son déplacement lui ferait perdre. */
async function moveAndFollow(from: number, to: number, event: MouseEvent): Promise<void> {
  const button = event.currentTarget as HTMLElement;
  move(from, to);
  await nextTick();
  button.focus();
}

/** Ajoute un bloc vide à la fin, déjà ouvert. */
function add(kind: BlockKind): void {
  const block = createBlock(kind, crypto.randomUUID());
  blocks.value = [...blocks.value, block];
  opened.value = block.id;
  adding.value = false;
}

/** Copie un bloc juste après lui. */
function duplicate(index: number): void {
  const source = blocks.value[index];
  if (!source) return;
  // Copie profonde : modifier la copie ne doit pas toucher l'original
  const copy = { ...JSON.parse(JSON.stringify(source)) as Block, id: crypto.randomUUID() };
  blocks.value = blocks.value.toSpliced(index + 1, 0, copy);
}

/** Retire un bloc tout de suite ; « Annuler » le remet à sa place. */
function remove(index: number): void {
  const block = blocks.value[index];
  if (!block) return;
  blocks.value = blocks.value.toSpliced(index, 1);
  push({
    tone: MessageTone.Success,
    title: fillText(texts.value.blockRemoved, { name: name(block) }),
    action: { label: ui.value.cancel, run: () => { blocks.value = blocks.value.toSpliced(index, 0, block); } },
  });
}

/** Remplace le contenu d'un bloc. */
function update(block: Block): void {
  blocks.value = blocks.value.map((other) => (other.id === block.id ? block : other));
}
</script>

<template>
  <div class="flex flex-col gap-item">
    <LaEmpty v-if="blocks.length === 0" :title="texts.noBlock" :text="texts.noBlockHint" />
    <ol v-else ref="list" role="list" class="flex flex-col gap-item">
      <li v-for="(block, index) in blocks" :key="block.id" class="flex flex-col gap-item p-item transition-colors duration-fast" :class="[SURFACE, { 'border-dashed bg-soft text-on-soft': dragging === index }]">
        <div class="flex items-center gap-near">
          <!-- Pour la souris et le doigt ; au clavier, Monter et Descendre font la même chose -->
          <span data-grip class="-my-near grid h-square w-track shrink-0 cursor-grab touch-none place-items-center text-muted select-none active:cursor-grabbing" @pointerdown="start(index, $event)"><LaIcon name="grip-vertical" /></span>
          <LaIconTile :icon="ICONS[block.kind]" />
          <div class="min-w-0 flex-1">
            <p class="font-bold">{{ name(block) }}</p>
            <p v-if="opened !== block.id" class="truncate text-support text-muted">{{ blockSummary(block) }}</p>
          </div>
        </div>
        <LaBadge v-if="!blockComplete(block)" class="self-start" :label="texts.incomplete" :tone="BadgeTone.Warning" icon="triangle-alert" />
        <LaBlockForm v-if="opened === block.id" :model-value="block" @update:model-value="update" />
        <div class="flex flex-wrap items-center gap-near">
          <LaButton class="me-auto max-tablet:w-full" size="sm" variant="secondary" :icon="opened === block.id ? 'check' : 'pencil'" :aria-expanded="opened === block.id" :aria-label="`${opened === block.id ? texts.fold : texts.edit} ${name(block)}`" @click="opened = opened === block.id ? '' : block.id">{{ opened === block.id ? texts.fold : texts.edit }}</LaButton>
          <div class="flex gap-near max-tablet:w-full max-tablet:justify-between">
            <LaIconButton icon="arrow-up" size="sm" :label="`${texts.moveUp} ${name(block)}`" :disabled="index === 0" @click="moveAndFollow(index, index - 1, $event)" />
            <LaIconButton icon="arrow-down" size="sm" :label="`${texts.moveDown} ${name(block)}`" :disabled="index === blocks.length - 1" @click="moveAndFollow(index, index + 1, $event)" />
            <LaIconButton icon="copy" size="sm" :label="`${texts.duplicate} ${name(block)}`" @click="duplicate(index)" />
            <LaIconButton icon="trash-2" size="sm" :label="`${texts.remove} ${name(block)}`" @click="remove(index)" />
          </div>
        </div>
      </li>
    </ol>
    <LaButton icon="plus" variant="secondary" aria-haspopup="dialog" block @click="adding = true">{{ texts.addBlock }}</LaButton>
    <span class="sr-only" role="status">{{ announced }}</span>

    <LaSheet v-model:open="adding" :title="texts.addBlock">
      <ul role="list" class="grid gap-near tablet:grid-cols-2">
        <li v-for="kind in Object.values(BlockKind)" :key="kind">
          <button type="button" class="stroke-surface flex size-full min-h-tall items-center gap-item rounded-lg p-near text-start outline-focus transition-colors duration-fast hov:bg-soft hov:text-on-soft foc:outline-halo foc:outline-solid press:bg-soft-press" @click="add(kind)">
            <LaIconTile :icon="ICONS[kind]" />
            <span><span class="block font-bold">{{ texts.blocks[kind].name }}</span><span class="mt-tight block text-support">{{ texts.blocks[kind].hint }}</span></span>
          </button>
        </li>
      </ul>
    </LaSheet>
  </div>
</template>
