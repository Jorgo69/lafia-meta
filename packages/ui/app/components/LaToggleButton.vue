<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Bouton à deux positions (Garder, Gardée) : le texte, l'icône et la couleur changent ensemble, jamais la couleur seule.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
-->
<script setup lang="ts">
import { IconSize } from '../enums/IconSize';
import { Toggle } from 'reka-ui';
import { ActionStatus } from '../enums/ActionStatus';
import { ButtonSize } from '../enums/ButtonSize';
import { ButtonVariant } from '../enums/ButtonVariant';
import type { IconName } from '../tokens/icons.generated';
import { buttonClass } from '../utils/button-class';

const props = withDefaults(defineProps<{
  offLabel: string;
  onLabel: string;
  offIcon: IconName;
  onIcon: IconName;
  size?: ButtonSize;
}>(), { size: ButtonSize.Small });

const pressed = defineModel<boolean>({ required: true });
const classes = computed(() => buttonClass({
  variant: pressed.value ? ButtonVariant.Accent : ButtonVariant.Secondary,
  size: props.size,
  status: ActionStatus.Idle,
  disabled: false,
  block: false,
  iconOnly: false,
}));
</script>

<template>
  <Toggle v-model="pressed" :class="classes">
    <LaIcon :name="pressed ? onIcon : offIcon" :size="size === ButtonSize.Small ? IconSize.Small : IconSize.Medium" />
    <span>{{ pressed ? onLabel : offLabel }}</span>
  </Toggle>
</template>
