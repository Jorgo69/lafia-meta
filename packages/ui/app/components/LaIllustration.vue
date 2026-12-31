<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Illustrations cousues : formes de tissu bordées d'un fil. Décoratives, le texte à côté dit la même chose.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 17:00 (lot 5 : retours et fenêtres ; lot 6 : navigation)
-->
<script setup lang="ts">
import { IllustrationName } from '../enums/IllustrationName';

const props = withDefaults(defineProps<{
  name: IllustrationName;
  /** Posée sur l'en-tête indigo : le tissu indigo y disparaîtrait, il devient vert. */
  onBrand?: boolean;
}>(), { onBrand: false });

// Fil blanc sur tissu foncé, fil encre sur tissu jaune
const ON_DARK = 'stitch stroke-cloth-white';
const ON_YELLOW = 'stitch fill-cloth-yellow stroke-cloth-ink';
const cloth = computed(() => (props.onBrand ? 'fill-cloth-green' : 'fill-cloth-indigo'));
const viewBox = computed(() => (props.name === IllustrationName.Hello ? '0 0 200 200' : '0 0 140 114'));
</script>

<template>
  <svg aria-hidden="true" :viewBox="viewBox" class="block overflow-visible">
    <template v-if="name === IllustrationName.Hello">
      <path d="M30 200c0-70 20-94 58-94s58 24 58 94z" :class="ON_YELLOW" />
      <path d="M128 138l34-76 22 11-34 92z" :class="ON_YELLOW" />
      <circle cx="88" cy="66" r="34" class="fill-cloth-skin" />
      <path d="M50 60c-2-54 78-54 76 0-20-14-54-14-76 0z" class="fill-cloth-red" :class="ON_DARK" />
      <circle cx="176" cy="54" r="15" class="fill-cloth-skin" />
      <path d="M76 78c8 8 16 8 24 0" class="fill-none stroke-cloth-white stroke-4" stroke-linecap="round" />
    </template>
    <template v-else-if="name === IllustrationName.Police">
      <path d="M28 112c0-38 10-50 32-50s32 12 32 50z" :class="[cloth, ON_DARK]" />
      <path d="M84 78l26-40 13 9-27 50z" :class="[cloth, ON_DARK]" />
      <circle cx="60" cy="40" r="20" class="fill-cloth-skin" />
      <path d="M36 32c3-26 45-26 48 0z" class="fill-cloth-yellow" />
      <path d="M32 30h60v8H32z" class="fill-cloth-ink" />
      <circle cx="118" cy="32" r="14" class="fill-cloth-red" :class="ON_DARK" />
    </template>
    <template v-else-if="name === IllustrationName.Home">
      <path d="M16 56L70 8l54 48z" class="fill-cloth-red" :class="ON_DARK" />
      <path d="M26 56h88v56H26z" :class="ON_YELLOW" />
      <path d="M58 78h24v34H58z" :class="cloth" />
      <path d="M36 68h14v14H36zM90 68h14v14H90z" class="fill-cloth-green" />
    </template>
    <template v-else-if="name === IllustrationName.Work">
      <path d="M50 34V20h40v14" class="fill-none stroke-cloth-ink" stroke-width="9" stroke-linejoin="round" />
      <rect x="16" y="34" width="108" height="78" rx="12" class="fill-cloth-green" :class="ON_DARK" />
      <path d="M16 66h108v10H16z" class="fill-cloth-ink" />
      <rect x="58" y="60" width="24" height="24" rx="5" class="fill-cloth-yellow" />
    </template>
    <template v-else-if="name === IllustrationName.Family">
      <path d="M14 112c0-36 8-46 28-46s28 10 28 46z" class="fill-cloth-red" :class="ON_DARK" />
      <circle cx="42" cy="46" r="18" class="fill-cloth-skin" />
      <path d="M24 40c0-24 36-24 36 0-10-6-26-6-36 0z" class="fill-cloth-yellow" />
      <path d="M72 112c0-40 8-54 28-54s28 14 28 54z" :class="[cloth, ON_DARK]" />
      <circle cx="100" cy="36" r="18" class="fill-cloth-skin" />
      <path d="M54 112c0-20 5-28 17-28s17 8 17 28z" :class="ON_YELLOW" />
      <circle cx="71" cy="72" r="12" class="fill-cloth-skin" />
    </template>
    <template v-else-if="name === IllustrationName.Scam">
      <rect x="42" y="4" width="56" height="108" rx="10" class="fill-cloth-ink" />
      <rect x="49" y="16" width="42" height="74" rx="3" class="fill-cloth-white" />
      <path d="M70 28l22 42H48z" class="fill-cloth-yellow stroke-cloth-ink stroke-3" stroke-linejoin="round" />
      <path d="M70 42v13M70 61v2" class="stroke-cloth-ink stroke-5" stroke-linecap="round" />
      <circle cx="112" cy="88" r="20" :class="ON_YELLOW" />
      <circle cx="26" cy="94" r="16" class="fill-cloth-red" :class="ON_DARK" />
    </template>
    <template v-else-if="name === IllustrationName.Empty">
      <path d="M36 52C36 2 104 2 104 52" class="fill-none stroke-cloth-ink" stroke-width="8" stroke-linecap="round" />
      <path d="M18 54h104l-14 58H32z" :class="ON_YELLOW" />
      <rect x="10" y="46" width="120" height="16" rx="8" class="fill-cloth-red" :class="ON_DARK" />
      <path d="M30 80h80M35 96h70" class="fill-none stroke-cloth-ink stroke-3" stroke-linecap="round" />
    </template>
    <template v-else-if="name === IllustrationName.Cut">
      <rect x="6" y="34" width="40" height="56" rx="10" :class="[cloth, ON_DARK]" />
      <rect x="94" y="34" width="40" height="56" rx="10" :class="ON_YELLOW" />
      <path d="M46 62c14 0 8 22 18 24M94 62c-14 0-8 22-18 24" class="fill-none stroke-cloth-red stroke-5" stroke-linecap="round" />
      <path d="M70 34v18M54 38l7 14M86 38l-7 14" class="fill-none stroke-cloth-ink stroke-4" stroke-linecap="round" />
    </template>
    <template v-else-if="name === IllustrationName.Lost">
      <path d="M65 8h10v104H65z" class="fill-cloth-ink" />
      <path d="M22 16h78l20 15-20 15H22z" :class="[cloth, ON_DARK]" />
      <path d="M118 54H46L28 68l18 14h72z" :class="ON_YELLOW" />
      <path d="M34 112c4-14 68-14 72 0z" class="fill-cloth-green" />
    </template>
    <template v-else>
      <path d="M22 48h96c0 38-14 56-32 64H54C36 104 22 86 22 48z" class="fill-cloth-green" :class="ON_DARK" />
      <path d="M84 48l28-44 14 8-24 36z" :class="ON_YELLOW" />
      <path d="M62 60h16v12h12v14H78v12H62V86H50V72h12z" class="fill-cloth-white" />
    </template>
  </svg>
</template>
