<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Change l'ordre d'affichage sur le site : tirer par la poignée, ou monter et descendre.
-->
<script setup lang="ts">
import type { ContentType, EntryRow } from '#shared/types/admin';

const props = defineProps<{ type: ContentType; rows: readonly EntryRow[] }>();
const emit = defineEmits<{ done: [] }>();
const texts = useAdminTexts();

const order = ref([...props.rows]);
const list = ref<HTMLElement | null>(null);
const announced = ref('');
const message = ref('');

/** Change une ligne de place et le dit aux lecteurs d'écran. */
function move(from: number, to: number): void {
  const row = order.value[from];
  if (!row || to < 0 || to >= order.value.length) return;
  order.value = moveItem(order.value, from, to);
  announced.value = fillText(texts.value.moved, { name: entryName(props.type, row.data), place: to + 1, total: order.value.length });
}
const { dragging, start } = useReorder(list, move);

async function save(): Promise<void> {
  await callApi('entries/order', { method: 'POST', body: { type: props.type.type, ids: order.value.map((row) => row.id) } }).catch((error: ApiRefusal) => {
    message.value = error.message;
    throw error;
  });
  emit('done');
}
</script>

<template>
  <div class="flex flex-col gap-stack">
    <ol ref="list" role="list" class="stroke-surface flex flex-col divide-y divide-line rounded-lg bg-page">
      <li v-for="(row, index) in order" :key="row.id" class="flex items-center gap-near px-near" :class="{ 'bg-soft text-on-soft': dragging === index }">
        <span class="grid h-tall w-track shrink-0 cursor-grab touch-none place-items-center text-muted select-none" @pointerdown="start(index, $event)"><LaIcon name="grip-vertical" /></span>
        <span class="min-w-0 flex-1 font-bold">{{ entryName(type, row.data) }}</span>
        <LaIconButton icon="arrow-up" size="sm" :label="`${texts.moveUp} ${entryName(type, row.data)}`" :disabled="index === 0" @click="move(index, index - 1)" />
        <LaIconButton icon="arrow-down" size="sm" :label="`${texts.moveDown} ${entryName(type, row.data)}`" :disabled="index === order.length - 1" @click="move(index, index + 1)" />
      </li>
    </ol>
    <span class="sr-only" role="status">{{ announced }}</span>
    <div class="grid gap-near tablet:grid-cols-2">
      <LaButton variant="secondary" block @click="emit('done')">{{ SCREEN.order.cancel }}</LaButton>
      <LaActionButton :label="SCREEN.order.save" :done-label="SCREEN.order.saved" :fail-text="message" :action="save" />
    </div>
  </div>
</template>
