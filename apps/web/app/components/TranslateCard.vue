<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 21:45
 @ Description: Un texte à traduire : le français, ce que d'autres proposent, et ta version.
-->
<script setup lang="ts">
import type { TextToHelp } from '#shared/types/community';

const props = defineProps<{ item: TextToHelp; language: string; label: string }>();
const texts = useWebTexts();
const { failure, send } = useCommunity();
const text = ref('');
const target = { entryId: props.item.entryId, path: props.item.path, language: props.language };

/** Propose sa version ; la même que quelqu'un d'autre compte comme un accord. */
async function propose(): Promise<void> {
  await send('translations', { ...target, source: props.item.source, text: text.value.trim() });
  text.value = '';
}
const vote = (id: string, agrees: boolean) => () => send(`proposals/${id}/vote`, { agrees });
</script>

<template>
  <LaCard :title="item.label" :level="2">
    <p lang="fr" dir="ltr" class="rounded-lg bg-sunken px-inner py-item whitespace-pre-line text-ink">{{ item.source }}</p>
    <div v-if="item.current"><p class="font-bold">{{ texts.translateCurrent }}</p><p :lang="language" dir="auto" class="mt-tight">{{ item.current }}</p></div>
    <div v-for="proposal in item.proposals" :key="proposal.id" class="flex flex-col gap-near border-t border-line pt-item">
      <p :lang="language" dir="auto" class="font-bold">{{ proposal.text }}</p>
      <p class="text-support">{{ fillText(texts.translateAgreed, { count: proposal.confirmations }) }}</p>
      <div class="grid grid-cols-2 gap-near">
        <LaActionButton size="sm" :label="texts.translateRight" :done-label="texts.helpThanks" icon="check" variant="secondary" :fail-text="failure" :action="vote(proposal.id, true)" />
        <LaActionButton size="sm" :label="texts.translateWrong" :done-label="texts.helpThanks" icon="circle-x" variant="secondary" :fail-text="failure" :action="vote(proposal.id, false)" />
      </div>
    </div>
    <LaField :label="fillText(texts.translateYours, { language: label })" bare><LaTextarea v-model="text" :lang="language" dir="auto" :maxlength="5000" /></LaField>
    <LaActionButton :label="texts.helpSend" :done-label="texts.helpSent" :fail-text="failure" :disabled-reason="text.trim() ? '' : texts.translateWrite" :action="propose" />
  </LaCard>
</template>
