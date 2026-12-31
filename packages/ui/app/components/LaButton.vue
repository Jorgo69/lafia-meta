<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Bouton de Lafia. Dessine une étape (repos, attente, réussite, désactivé) ; le déroulé complet d'une action est dans LaActionButton. Avec `to`, c'est un lien qui a l'air d'un bouton.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
-->
<script setup lang="ts">
import { IconSize } from '../enums/IconSize';
import { ActionStatus } from '../enums/ActionStatus';
import { ButtonSize } from '../enums/ButtonSize';
import { ButtonVariant } from '../enums/ButtonVariant';
import type { IconName } from '../tokens/icons.generated';
import { buttonClass } from '../utils/button-class';
import { cn } from '../utils/cn';

const props = withDefaults(defineProps<{
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
  status?: ActionStatus;
  disabled?: boolean;
  /** Prend toute la largeur disponible. */
  block?: boolean;
  /** Bouton carré : le texte n'est plus affiché, seulement lu (voir LaIconButton). */
  iconOnly?: boolean;
  type?: 'button' | 'submit';
  /** Adresse : lien interne, site externe ou `tel:117`. */
  to?: string;
}>(), { variant: ButtonVariant.Primary, size: ButtonSize.Medium, status: ActionStatus.Idle, disabled: false, block: false, iconOnly: false, type: 'button' });

const emit = defineEmits<{ click: [event: MouseEvent] }>();
defineOptions({ inheritAttrs: false });
const attrs = useAttrs();

// L'urgence n'est jamais désactivée ni en attente : l'appel doit toujours pouvoir partir
const urgent = computed(() => props.variant === ButtonVariant.Emergency);
const off = computed(() => props.disabled && !urgent.value);
const step = computed(() => (urgent.value ? ActionStatus.Idle : props.status));
const busy = computed(() => step.value === ActionStatus.Pending);
const shownIcon = computed<IconName | undefined>(() => (step.value === ActionStatus.Done ? 'check' : props.icon));
const link = computed(() => (off.value ? '' : props.to ?? ''));

const classes = computed(() => cn(
  buttonClass({ variant: props.variant, size: props.size, status: step.value, disabled: off.value, block: props.block, iconOnly: props.iconOnly }),
  attrs.class as string | undefined,
));
const others = computed(() => {
  const { class: _class, ...rest } = attrs;

  return rest;
});

/** Transmet le clic, sauf désactivé ou en attente (aria-disabled garde le bouton lisible au lecteur d'écran). */
function onClick(event: MouseEvent): void {
  if (off.value || busy.value) {
    event.preventDefault();
    event.stopPropagation();

    return;
  }

  emit('click', event);
}
</script>

<template>
  <NuxtLink v-if="link" v-bind="others" :to="link" :external="link.startsWith('tel:')" :class="classes" @click="onClick">
    <LaIcon v-if="shownIcon" :name="shownIcon" :size="size === ButtonSize.Small && !iconOnly ? IconSize.Small : IconSize.Medium" />
    <span :class="{ 'sr-only': iconOnly }"><slot /></span>
  </NuxtLink>
  <button v-else v-bind="others" :type="type" :class="classes" :aria-disabled="off || undefined" :aria-busy="busy || undefined" @click="onClick">
    <!-- L'indicateur prend la place de l'icône : ni la taille ni le texte du bouton ne changent -->
    <LaIcon v-if="busy" name="loader-circle" :size="size === ButtonSize.Small && !iconOnly ? IconSize.Small : IconSize.Medium" class="animate-spin" />
    <LaIcon v-else-if="shownIcon" :name="shownIcon" :size="size === ButtonSize.Small && !iconOnly ? IconSize.Small : IconSize.Medium" />
    <span :class="{ 'sr-only': iconOnly }"><slot /></span>
  </button>
</template>
