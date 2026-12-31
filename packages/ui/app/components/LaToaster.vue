<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 16:30
 @ Description: Affiche les messages de useToast : en bas au téléphone, dans le coin sur grand écran. Annoncés aux lecteurs d'écran, fermés d'un glissement. À poser une seule fois, à la racine.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import { ToastAction, ToastClose, ToastProvider, ToastRoot, ToastViewport } from 'reka-ui';
import { ButtonSize } from '../enums/ButtonSize';
import { ButtonVariant } from '../enums/ButtonVariant';
import { MessageTone } from '../enums/MessageTone';
import { toastDuration, type Toast } from '../utils/toast-queue';

const texts = useUiTexts();
const { toasts, dismiss, error } = useToast();

/** Lance l'action du message ; un échec se dit, il ne disparaît pas en silence. */
async function run(toast: Toast): Promise<void> {
  try {
    await toast.action?.run();
  } catch {
    error(texts.value.actionFailed);
  }
}
</script>

<template>
  <ToastProvider :label="texts.message" swipe-direction="down">
    <ToastRoot
      v-for="toast in toasts"
      :key="toast.id"
      :duration="toastDuration(toast)"
      :type="toast.tone === MessageTone.Danger ? 'foreground' : 'background'"
      class="pointer-events-auto rounded-md outline-focus foc:outline-halo foc:outline-offset-halo foc:outline-solid data-[state=closed]:animate-vanish data-[state=open]:animate-rise data-[swipe=move]:translate-y-(--reka-toast-swipe-move-y)"
      @update:open="(open) => { if (!open) dismiss(toast.id); }"
    >
      <LaMessage :tone="toast.tone" :title="toast.title" :text="toast.text" floating>
        <template v-if="toast.action" #action>
          <ToastAction as-child :alt-text="toast.action.label"><LaButton :size="ButtonSize.Small" :variant="ButtonVariant.Secondary" @click="run(toast)">{{ toast.action.label }}</LaButton></ToastAction>
        </template>
        <template #close>
          <ToastClose as-child><LaIconButton icon="x" :label="texts.close" :size="ButtonSize.Small" class="text-current" /></ToastClose>
        </template>
      </LaMessage>
    </ToastRoot>
    <ToastViewport :label="texts.messages" class="pointer-events-none fixed inset-x-gutter bottom-message z-message flex flex-col gap-near outline-none tablet:start-auto tablet:w-full tablet:max-w-message" />
  </ToastProvider>
</template>
