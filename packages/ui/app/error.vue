<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 16:30
 @ Description: Page affichée quand une adresse n'existe pas ou qu'une page plante, dans le site comme dans l'admin.
-->
<script setup lang="ts">
import type { NuxtError } from '#app';
import { ButtonVariant } from './enums/ButtonVariant';
import { ErrorKind } from './enums/ErrorKind';

const props = defineProps<{ error: NuxtError }>();
const texts = useUiTexts();
const online = useOnline();
const kind = computed(() => errorKind(props.error.statusCode, online.value));
const missing = computed(() => kind.value === ErrorKind.NotFound);

useHead({ title: () => texts.value[missing.value ? 'notFoundTitle' : 'serverTitle'], meta: [{ name: 'robots', content: 'noindex' }] });

/** Relance la page telle quelle. */
function reload(): void {
  window.location.reload();
}

/** Efface l'erreur et ramène à l'accueil. */
function goHome(): void {
  void clearError({ redirect: '/' });
}
</script>

<template>
  <main class="mx-auto flex min-h-dvh max-w-content flex-col justify-center px-gutter py-part">
    <LaError :kind="kind" :retry="reload" :level="1">
      <template #actions><LaButton icon="house" :variant="missing ? ButtonVariant.Primary : ButtonVariant.Secondary" block @click="goHome">{{ texts.goHome }}</LaButton></template>
    </LaError>
  </main>
</template>
