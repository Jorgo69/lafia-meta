<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Bouton carré avec une icône seule. Le nom de l'action est obligatoire : il est lu par les lecteurs d'écran et affiché au survol.
-->
<script setup lang="ts">
import type { ActionStatus } from '../enums/ActionStatus';
import { ButtonSize } from '../enums/ButtonSize';
import { ButtonVariant } from '../enums/ButtonVariant';
import type { IconName } from '../tokens/icons.generated';

withDefaults(defineProps<{
  icon: IconName;
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  status?: ActionStatus;
  disabled?: boolean;
  to?: string;
}>(), { variant: ButtonVariant.Ghost, size: ButtonSize.Medium, status: 'idle', disabled: false });

defineEmits<{ click: [event: MouseEvent] }>();
</script>

<template>
  <LaButton :icon="icon" :variant="variant" :size="size" :status="status" :disabled="disabled" v-bind="to === undefined ? {} : { to }" icon-only :title="label" @click="$emit('click', $event)">
    {{ label }}
  </LaButton>
</template>
