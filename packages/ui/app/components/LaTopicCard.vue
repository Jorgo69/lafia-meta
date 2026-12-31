<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 14:44
 @ Description: Carte d'un thème (police, maison, travail) : grande image cousue, pour choisir sans lire.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 18:20 (écrans, lot C)
-->
<script setup lang="ts">
import type { IllustrationName } from '../enums/IllustrationName';
import type { Tint } from '../enums/Tint';
import { TINT } from '../utils/surface-class';

withDefaults(defineProps<{
  title: string;
  hint?: string | undefined;
  illustration: IllustrationName;
  tint: Tint;
  to: string;
  level?: 2 | 3 | 4;
}>(), { hint: undefined, level: 3 });
</script>

<template>
  <article
    class="stroke-sun relative flex flex-col justify-between gap-stack overflow-hidden rounded-xl px-inner pt-inner inset-ring-frame inset-ring-transparent outline-focus transition-[box-shadow,transform] duration-fast ease-out press-link:scale-press hov:inset-ring-on-tint press-link:inset-ring-on-tint foc-link:outline-halo foc-link:outline-offset-halo foc-link:outline-solid"
    :class="TINT[tint]"
  >
    <div>
      <component :is="`h${level}`" class="text-section font-bold"><LaAnchor :to="to" class="cover-link">{{ title }}</LaAnchor></component>
      <p v-if="hint" class="mt-tight text-support">{{ hint }}</p>
    </div>
    <LaIllustration :name="illustration" class="w-picture max-w-full self-end" />
  </article>
</template>
