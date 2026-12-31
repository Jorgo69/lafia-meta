<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:10
 @ Description: Petite liste à remplir dans un bloc (étapes, chiffres, à faire) : ajouter, retirer, changer l'ordre.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 19:36 (lot F)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts" generic="T">
const props = defineProps<{
  /** Nom d'un élément (« Étape »). */
  name: string;
  /** Élément vide. */
  create: () => T;
}>();
const items = defineModel<T[]>({ required: true });
defineSlots<{ default: (scope: { item: T; index: number; label: string; update: (item: T) => void }) => unknown }>();
const texts = useAdminTexts();

/** Remplace un élément sans toucher aux autres. */
function update(index: number, item: T): void {
  items.value = items.value.map((other, position) => (position === index ? item : other));
}

/** Retire un élément. */
function remove(index: number): void {
  items.value = items.value.filter((_, position) => position !== index);
}

const label = (index: number): string => fillText(texts.value.item, { name: props.name, number: index + 1 });
</script>

<template>
  <div role="group" :aria-label="name" class="flex flex-col gap-item">
    <div v-for="(item, index) in items" :key="index" class="flex flex-col gap-near border-s-frame border-line-strong ps-item">
      <div class="flex flex-wrap items-center justify-between gap-near">
        <p class="font-bold">{{ label(index) }}</p>
        <div class="flex gap-near">
          <LaIconButton icon="arrow-up" size="sm" :label="`${texts.moveUp} ${label(index)}`" :disabled="index === 0" @click="items = moveItem(items, index, index - 1)" />
          <LaIconButton icon="arrow-down" size="sm" :label="`${texts.moveDown} ${label(index)}`" :disabled="index === items.length - 1" @click="items = moveItem(items, index, index + 1)" />
          <LaIconButton icon="trash-2" size="sm" :label="`${texts.remove} ${label(index)}`" @click="remove(index)" />
        </div>
      </div>
      <slot :item="item" :index="index" :label="label(index)" :update="(next: T) => update(index, next)" />
    </div>
    <div><LaButton icon="plus" size="sm" variant="secondary" :aria-label="`${texts.add} ${name}`" @click="items = [...items, create()]">{{ texts.add }}</LaButton></div>
  </div>
</template>
