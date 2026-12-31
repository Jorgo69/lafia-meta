<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:55
 @ Description: Ligne d'une liste de numéros : le service, quand l'appeler, et le numéro. Toute la ligne appelle, ou copie sur un ordinateur.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 18:20 (écrans, lot C)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 20:10 (écrans, lot D)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import { COVERED } from '../utils/surface-class';

const props = defineProps<{
  /** Numéro ou code USSD, comme on le lit. */
  number: string;
  /** Ce qu'on compose, si ce n'est pas exactement ce qu'on lit. */
  dial?: string | undefined;
  /** Service joint. */
  label: string;
  /** Quand l'appeler. */
  hint?: string | undefined;
  /** Nom d'origine, montré à côté d'une traduction pas encore relue. */
  original?: string | undefined;
}>();

/** Numéro court en colonne à gauche ; un numéro complet prend sa propre ligne, sinon il écraserait le reste. */
const short = computed(() => props.number.length <= 4);
const { tag, bind, outcome, verb, icon } = useDial(() => props.dial ?? props.number);
</script>

<template>
  <!-- Focus vers l'intérieur : le cadre de la liste couperait un anneau extérieur -->
  <li class="first:rounded-t-lg last:rounded-b-lg" :class="COVERED">
    <component :is="tag" v-bind="bind" class="flex min-h-tall w-full items-center gap-item rounded-lg px-inner py-item text-start text-ink no-underline -outline-offset-halo outline-focus foc:outline-halo foc:outline-solid">
      <span v-if="short" class="min-w-square text-section font-bold"><bdi dir="ltr">{{ number }}</bdi></span>
      <span class="min-w-0 flex-1">
        <span class="block font-bold">{{ label }}</span>
        <span v-if="original" class="block text-support"><bdi lang="fr">{{ original }}</bdi></span>
        <span v-if="!short" class="mt-tight block text-section font-bold tabular-nums"><bdi dir="ltr">{{ number }}</bdi></span>
        <span class="mt-tight block text-support" role="status">{{ outcome || hint || verb }}</span>
      </span>
      <span v-if="hint" class="sr-only">{{ verb }}</span>
      <LaIcon :name="icon" />
    </component>
  </li>
</template>
