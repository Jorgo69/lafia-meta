<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Lien dans un texte, toujours souligné. Un site externe s'ouvre dans un nouvel onglet et le dit. Toute adresse douteuse (javascript:, data:) reste un simple texte.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import { IconSize } from '../enums/IconSize';
import { linkKind } from '../utils/link-kind';

defineProps<{ to: string }>();
const texts = useUiTexts();

const LOOK = 'rounded-sm font-bold text-link underline decoration-thin underline-offset-line outline-focus hov:decoration-thick foc:outline-halo foc:outline-offset-halo foc:outline-solid press:bg-soft-press';
</script>

<template>
  <LaAnchor v-slot="{ kind }" :to="to" :class="linkKind(to) === 'unsafe' ? undefined : LOOK">
    <slot /><template v-if="kind === 'external'"><LaIcon name="external-link" :size="IconSize.Small" class="ms-tight inline-block align-text-bottom" /><span class="sr-only"> ({{ texts.newTab }})</span></template>
  </LaAnchor>
</template>
