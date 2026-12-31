<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 21:45
 @ Description: Aider : traduire, ou signaler une erreur sur une page.
-->
<script setup lang="ts">
import type { CorrectionReason } from '#shared/types/community';

const site = await useSite();
const { data: entries } = await useContent('search');
const texts = useWebTexts();
const route = useRoute();
const { failure, send } = useCommunity();

/** Page d'où vient la personne ; une adresse inventée retombe sur l'accueil. */
const asked = /^\/[a-z0-9/-]*$/.test(String(route.query.page ?? '')) ? String(route.query.page) : '/';
const page = ref<string | null>(asked);
const reason = ref<CorrectionReason | null>(null);
const note = ref('');

const pages = computed(() => {
  const known = [{ value: '/', label: site.value.menu[0]?.label ?? site.value.name }, ...(entries.value ?? []).map(({ value, label }) => ({ value, label }))];

  return known.some((item) => item.value === asked) ? known : [{ value: asked, label: asked }, ...known];
});
const reasons = computed(() => ([
  { value: 'wrongNumber', label: texts.value.reasonNumber, icon: 'phone' },
  { value: 'closed', label: texts.value.reasonClosed, icon: 'map-pin' },
  { value: 'mistake', label: texts.value.reasonMistake, icon: 'scale' },
  { value: 'translation', label: texts.value.reasonTranslation, icon: 'languages' },
  { value: 'other', label: texts.value.reasonOther, icon: 'info' },
] as const));

/** Envoie, puis vide : une deuxième erreur peut se signaler aussitôt. */
async function report(): Promise<void> {
  await send('corrections', { page: page.value, reason: reason.value, text: note.value });
  note.value = '';
}

useSeoMeta({ title: () => texts.value.helpTitle, ogTitle: () => texts.value.helpTitle });
</script>

<template>
  <SitePage>
    <template #header><LaHeader back="/plus" :title="texts.helpTitle" illustration="hello"><template #actions><SosButton /></template></LaHeader></template>
    <LaEmpty v-if="!site.community" :title="texts.helpClosed" :level="2" />
    <div v-else class="grid items-start gap-group desktop:grid-cols-2">
      <section class="flex flex-col gap-inner">
        <h2 class="text-section font-bold">{{ texts.helpReport }}</h2>
        <p>{{ texts.helpUrgent }}</p>
        <LaForm :submit-label="texts.helpSend" :done-label="texts.helpSent" :fail-text="failure" :action="report">
          <LaField :label="texts.helpPage"><LaSelect v-model="page" :options="pages" /></LaField>
          <LaField :label="texts.helpReason" group><LaChoices v-model="reason" :options="reasons" /></LaField>
          <LaField :label="texts.helpNote" :help="texts.helpNoteHint" :optional="reason !== 'other'"><LaTextarea v-model="note" :maxlength="1000" /></LaField>
        </LaForm>
      </section>
      <section class="flex flex-col gap-inner">
        <h2 class="text-section font-bold">{{ texts.helpTranslate }}</h2>
        <LaList :label="texts.helpTranslate"><LaRow :title="texts.helpTranslateOpen" :hint="texts.helpTranslateHint" icon="languages" tint="yellow" to="/plus/traduire" /></LaList>
        <p>{{ texts.helpAnonymous }}</p>
      </section>
    </div>
  </SitePage>
</template>
