<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 21:45
 @ Description: Les blocs d'une page. Sous chaque bloc pas encore relu, le même en français, que la personne peut cacher.
-->
<script setup lang="ts">
import type { Block } from '@lafia/ui/app/utils/blocks';

const props = defineProps<{
  blocks: readonly Block[];
  /** Les mêmes en français ; vide : rien à comparer. */
  original: readonly Block[];
}>();
const texts = useWebTexts();
const french = useFrenchShown();

/** Bloc français correspondant, s'il dit autre chose : un bloc pas traduit ne se montre pas deux fois. */
function sourceOf(block: Block): Block | undefined {
  const found = props.original.find((item) => item.id === block.id);

  return found && JSON.stringify(found) !== JSON.stringify(block) ? found : undefined;
}
</script>

<template>
  <div v-if="original.length > 0"><LaButton size="sm" variant="secondary" icon="languages" :aria-pressed="french" @click="french = !french">{{ french ? texts.hideFrench : texts.showFrench }}</LaButton></div>
  <template v-for="block in blocks" :key="block.id">
    <LaBlockView :block="block" />
    <LaOriginal v-if="french && sourceOf(block)" :label="texts.inFrench"><LaBlockView :block="sourceOf(block)!" :level="3" /></LaOriginal>
  </template>
</template>
