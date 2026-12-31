<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 14:44
 @ Description: Ce qu'il faut faire et ne pas faire, côte à côte sur grand écran. Coche et croix disent la même chose que la couleur.
-->
<script setup lang="ts">
import type { IconName } from '../tokens/icons.generated';

const props = withDefaults(defineProps<{ dos: readonly string[]; donts: readonly string[]; level?: 3 | 4 }>(), { level: 3 });
const texts = useUiTexts();

/** Une colonne vide ne s'affiche pas. */
const columns = computed(() => ([
  { key: 'do', title: texts.value.toDo, items: props.dos, icon: 'circle-check' as IconName, look: 'bg-success text-on-success' },
  { key: 'dont', title: texts.value.toAvoid, items: props.donts, icon: 'circle-x' as IconName, look: 'bg-danger text-on-danger' },
]).filter((column) => column.items.length > 0));
</script>

<template>
  <div class="grid gap-item" :class="{ 'tablet:grid-cols-2': columns.length > 1 }">
    <section v-for="column in columns" :key="column.key" class="stroke-sun rounded-lg p-inner" :class="column.look">
      <component :is="`h${level}`" class="font-bold">{{ column.title }}</component>
      <ul role="list" class="mt-near flex flex-col gap-near">
        <li v-for="item in column.items" :key="item" class="flex items-start gap-near"><LaIcon :name="column.icon" />{{ item }}</li>
      </ul>
    </section>
  </div>
</template>
