<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 16:30
 @ Description: Message court : réussite, à savoir, attention, erreur. Icône et texte disent la même chose que la couleur. Sert sous un bouton, en bandeau et dans LaToaster.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import { IconSize } from '../enums/IconSize';
import { MessageTone } from '../enums/MessageTone';
import type { IconName } from '../tokens/icons.generated';
import { MESSAGE } from '../utils/surface-class';

withDefaults(defineProps<{
  tone: MessageTone;
  title: string;
  text?: string | undefined;
  /** Remplace l'icône du sens (« hors ligne »). */
  icon?: IconName | undefined;
  /** Posé par-dessus la page : un contour l'en détache. */
  floating?: boolean;
}>(), { text: undefined, icon: undefined, floating: false });

/** `action` : bouton sous le texte ; `close` : bouton au bout de la ligne. */
defineSlots<{ action?: () => unknown; close?: () => unknown }>();

const ICONS: Record<MessageTone, IconName> = {
  [MessageTone.Success]: 'circle-check',
  [MessageTone.Info]: 'info',
  [MessageTone.Warning]: 'triangle-alert',
  [MessageTone.Danger]: 'circle-x',
};
</script>

<template>
  <div class="flex items-start gap-near rounded-md px-inner py-near text-support" :class="[MESSAGE[tone], floating ? 'stroke-message' : 'stroke-sun']">
    <LaIcon :name="icon ?? ICONS[tone]" :size="IconSize.Small" class="mt-px" />
    <div class="min-w-0 flex-1">
      <p :class="{ 'font-bold': text }">{{ title }}</p>
      <p v-if="text" class="mt-tight">{{ text }}</p>
      <div v-if="$slots.action" class="mt-near"><slot name="action" /></div>
    </div>
    <!-- Marges négatives : la croix garde ses 44 px sans grandir le message, au niveau de la première ligne -->
    <div v-if="$slots.close" class="-my-near -me-near"><slot name="close" /></div>
  </div>
</template>
