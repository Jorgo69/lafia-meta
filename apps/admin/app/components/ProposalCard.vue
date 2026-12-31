<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 21:45
 @ Description: Une proposition à décider : la traduction se corrige avant d'être acceptée.
-->
<script setup lang="ts">
import type { Proposal } from '#shared/types/admin';

const props = defineProps<{ item: Proposal; language: string }>();
const emit = defineEmits<{ decided: [] }>();
const text = ref(props.item.text);
const message = ref('');
const isTranslation = computed(() => props.item.kind === 'translation');
const open = computed(() => props.item.status === 'new' || props.item.status === 'shown');
const title = computed(() => (isTranslation.value ? fillText(SCREEN.proposals.translation, { language: props.language }) : SCREEN.proposals.reasons[props.item.reason ?? 'other']));

/** Applique la décision ; la liste se relit ensuite. */
async function decide(accept: boolean): Promise<void> {
  try {
    await callApi(`proposals/${props.item.id}`, { method: 'POST', body: { accept, ...(isTranslation.value && accept ? { text: text.value } : {}) } });
    emit('decided');
  } catch (error) {
    message.value = (error as ApiRefusal).message;
    throw error;
  }
}
</script>

<template>
  <LaCard :title="title" :hint="isTranslation ? undefined : fillText(SCREEN.proposals.on, { page: item.page })" :icon="isTranslation ? 'languages' : 'info'" :level="2">
    <template #badges>
      <LaBadge :label="fillText(SCREEN.proposals.agreed, { count: item.confirmations })" tone="success" />
      <LaBadge v-if="item.objections > 0" :label="fillText(SCREEN.proposals.against, { count: item.objections })" tone="danger" />
      <LaBadge v-if="item.status !== 'new'" :label="SCREEN.proposals.states[item.status]" tone="info" />
    </template>
    <template v-if="isTranslation">
      <div><p class="font-bold">{{ SCREEN.proposals.original }}</p><p class="mt-tight whitespace-pre-line">{{ item.source }}</p></div>
      <LaField v-if="open" :label="SCREEN.proposals.version" bare><LaTextarea v-model="text" :lang="item.language" dir="auto" /></LaField>
      <p v-else :lang="item.language" dir="auto" class="whitespace-pre-line">{{ item.text }}</p>
    </template>
    <p v-else class="whitespace-pre-line">{{ item.text || SCREEN.proposals.noNote }}</p>
    <p v-if="item.entry"><LaLink :to="`/contenus/${item.entry.type}/${item.entry.id}`">{{ SCREEN.proposals.open }}</LaLink></p>
    <div v-if="open" class="mt-auto grid gap-near tablet:grid-cols-2">
      <LaActionButton :label="isTranslation ? SCREEN.proposals.accept : SCREEN.proposals.fixed" :done-label="SCREEN.proposals.accepted" icon="check" :fail-text="message" :action="() => decide(true)" />
      <LaActionButton :label="SCREEN.proposals.refuse" :done-label="SCREEN.proposals.refused" variant="secondary" :fail-text="message" :action="() => decide(false)" />
    </div>
  </LaCard>
</template>
