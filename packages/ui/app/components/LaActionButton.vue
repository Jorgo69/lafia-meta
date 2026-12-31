<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Bouton qui mène une action jusqu'au bout : attente, réussite, ou échec avec un message et « Réessayer ». Désactivé, il dit pourquoi.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 16:30 (contrôle avant envoi, pour LaForm ; lot 4 : tailles nommées ; lot 5 : retours et fenêtres)
-->
<script setup lang="ts">
import { ActionStatus } from '../enums/ActionStatus';
import { ButtonSize } from '../enums/ButtonSize';
import { ButtonVariant } from '../enums/ButtonVariant';
import { MessageTone } from '../enums/MessageTone';
import type { IconName } from '../tokens/icons.generated';

const props = withDefaults(defineProps<{
  label: string;
  /** Texte affiché un instant après la réussite (« Envoyé »). */
  doneLabel: string;
  /** Action à mener ; une promesse rejetée est un échec. */
  action: () => unknown;
  icon?: IconName;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Message en cas d'échec ; à défaut, un message général. */
  failText?: string;
  /** Raison qui désactive le bouton ; affichée dessous. Vide : le bouton est actif. */
  disabledReason?: string;
  type?: 'button' | 'submit';
  /** Contrôle avant de lancer (formulaire) ; faux : rien ne part, et ce n'est pas un échec. */
  guard?: () => boolean;
}>(), { variant: ButtonVariant.Primary, size: ButtonSize.Medium, failText: '', disabledReason: '', type: 'button', guard: () => true });

const emit = defineEmits<{ fail: [error: unknown] }>();
defineOptions({ inheritAttrs: false });

const texts = useUiTexts();
const reasonId = useId();
const { status, run } = useAction(() => props.action(), (error) => emit('fail', error));

/** Lance l'action si le contrôle préalable l'accepte. */
function start(): void {
  if (props.guard()) void run();
}

const failed = computed(() => status.value === ActionStatus.Failed);
const shownLabel = computed(() => {
  if (failed.value) return texts.value.retry;

  return status.value === ActionStatus.Done ? props.doneLabel : props.label;
});
const shownIcon = computed<IconName | undefined>(() => (failed.value ? 'refresh-cw' : props.icon));
</script>

<template>
  <div class="flex w-full flex-col gap-near">
    <LaMessage v-if="failed" role="alert" :tone="MessageTone.Danger" :title="failText || texts.actionFailed" />
    <LaButton
      v-bind="{ ...$attrs, ...(shownIcon ? { icon: shownIcon } : {}) }"
      :variant="variant"
      :size="size"
      :status="status"
      :type="type"
      :disabled="disabledReason !== ''"
      :aria-describedby="disabledReason ? reasonId : undefined"
      block
      @click="start"
    >
      {{ shownLabel }}
    </LaButton>
    <p v-if="disabledReason" :id="reasonId" class="text-support text-muted">{{ disabledReason }}</p>
    <span class="sr-only" role="status">{{ status === ActionStatus.Done ? doneLabel : '' }}</span>
  </div>
</template>
