<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Un écran de l'admin : titre, retour, puis l'attente, l'échec ou le contenu.
-->
<script setup lang="ts">
import type { ErrorKind } from '@lafia/ui/app/enums/ErrorKind';

const props = withDefaults(defineProps<{
  title: string;
  /** Rubrique, au-dessus du titre. */
  name?: string;
  /** Page parente : montre la flèche de retour. */
  back?: string;
  waiting?: boolean;
  failure?: ErrorKind | null;
  retry?: (() => unknown) | undefined;
}>(), { name: '', back: '', waiting: false, failure: null, retry: undefined });
defineSlots<{ actions?: () => unknown; default?: () => unknown }>();
useHead({ title: () => props.title });
</script>

<template>
  <LaPage>
    <template #header>
      <LaHeader :title="title" v-bind="{ ...(name ? { name } : {}), ...(back ? { back } : {}) }">
        <template v-if="$slots.actions" #actions><slot name="actions" /></template>
      </LaHeader>
    </template>
    <LaLoading v-if="waiting" />
    <LaError v-else-if="failure" :kind="failure" :retry="retry" :level="2" />
    <slot v-else />
  </LaPage>
</template>
