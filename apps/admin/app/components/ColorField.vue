<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Une couleur : son code, et le nuancier de l'appareil.
-->
<script setup lang="ts">
const props = defineProps<{ label: string; error?: string | undefined }>();
const model = defineModel<string>({ required: true });
/** Le nuancier refuse un code à moitié écrit : il garde alors du noir. */
const known = computed(() => (/^#[0-9a-f]{6}$/i.test(model.value) ? model.value : undefined));
</script>

<template>
  <LaField :label="props.label" :error="error">
    <div class="flex items-center gap-near">
      <LaInput v-model="model" class="min-w-0 flex-1" />
      <input type="color" :value="known" :aria-label="`${SCREEN.theme.pick} ${label}`" class="size-control shrink-0 cursor-pointer rounded-lg border-frame border-line-strong bg-page p-tight outline-focus foc:outline-halo foc:outline-solid" @input="model = ($event.target as HTMLInputElement).value.toUpperCase()">
    </div>
  </LaField>
</template>
