<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:10
 @ Description: Bloc tel que les visiteurs le voient. Sert à l'aperçu de l'admin et aux pages du site : ce qu'on voit est ce qui sortira.
-->
<script setup lang="ts">
import { BlockKind } from '../enums/BlockKind';
import type { Block } from '../utils/blocks';

withDefaults(defineProps<{ block: Block; level?: 2 | 3 }>(), { level: 2 });
</script>

<template>
  <!-- Textes toujours affichés tels quels, jamais lus comme du HTML : l'admin ne peut pas casser la page -->
  <section v-if="block.kind === BlockKind.Text" class="flex flex-col gap-near">
    <component :is="`h${level}`" v-if="block.title" class="text-section font-bold">{{ block.title }}</component>
    <p class="whitespace-pre-line">{{ block.text }}</p>
  </section>
  <section v-else-if="block.kind === BlockKind.Steps" class="flex flex-col gap-inner">
    <component :is="`h${level}`" v-if="block.title" class="text-section font-bold">{{ block.title }}</component>
    <LaSteps :steps="block.steps" />
  </section>
  <LaNote v-else-if="block.kind === BlockKind.Note" :kind="block.note" :title="block.title"><p class="whitespace-pre-line">{{ block.text }}</p></LaNote>
  <LaDoDont v-else-if="block.kind === BlockKind.DoDont" :dos="block.dos.filter(Boolean)" :donts="block.donts.filter(Boolean)" />
  <LaFacts v-else-if="block.kind === BlockKind.Facts" :facts="block.facts" />
  <LaDisclosure v-else-if="block.kind === BlockKind.Question" :title="block.title"><p class="whitespace-pre-line">{{ block.text }}</p></LaDisclosure>
  <LaEmergencyPanel v-else-if="block.kind === BlockKind.Call" :numbers="[{ number: block.number, label: block.label }]" />
  <LaSource v-else :title="block.title" :reference="block.reference" :to="block.to" :checked-on="block.checkedOn" />
</template>
