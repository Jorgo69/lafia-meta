<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Ligne d'un numéro d'urgence. Au téléphone, un appui appelle tout de suite, même sans internet. À l'ordinateur, il copie le numéro.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 17:55 (lot 4 : tailles nommées ; écrans, lot B)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
const props = defineProps<{
  /** Numéro à composer (« 117 »). */
  number: string;
  /** Service joint (« Police »). */
  label: string;
  /** Quand l'appeler (« Vol, agression ») ; à défaut, ce que fait l'appui. */
  hint?: string | undefined;
  /** Nom d'origine, montré à côté d'une traduction pas encore relue. */
  original?: string | undefined;
}>();

const { tag, bind, outcome, verb, icon } = useDial(() => props.number);

const LOOK = 'flex min-h-tall w-full items-center gap-item rounded-md bg-page px-inner py-near text-start text-ink no-underline outline-on-emergency transition-[background-color,transform] duration-fast ease-out hov:bg-soft foc:outline-halo foc:outline-offset-halo foc:outline-solid press:scale-press press:bg-soft-press';
</script>

<template>
  <component :is="tag" v-bind="bind" :class="LOOK">
    <span class="min-w-tall text-title font-bold"><bdi dir="ltr">{{ number }}</bdi></span>
    <span class="flex-1">
      <span class="block font-bold">{{ label }}</span>
      <span v-if="original" class="block text-support"><bdi lang="fr">{{ original }}</bdi></span>
      <span class="block text-support text-muted" role="status">{{ outcome || hint || verb }}</span>
    </span>
    <span v-if="hint" class="sr-only">{{ verb }}</span>
    <LaIcon :name="icon" class="text-on-delete" />
  </component>
</template>
