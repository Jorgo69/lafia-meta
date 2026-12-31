<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 21:45
 @ Description: Traduire Lafia, quelques textes à la fois, dans la langue qu'on parle.
-->
<script setup lang="ts">
import type { TextsToHelp } from '#shared/types/community';

/** Textes montrés à la fois : assez pour avancer, assez peu pour ne pas décourager. */
const STEP = 5;
const site = await useSite();
const texts = useWebTexts();
const reading = useLanguage();
const { apiBase } = useRuntimeConfig().public;

// La première langue est celle de l'original : elle ne se traduit pas
const languages = useLanguageOptions(site);
const options = computed(() => languages.value.slice(1));
const language = ref<string | null>(options.value.find((item) => item.value === reading.value)?.value ?? null);
const label = computed(() => options.value.find((item) => item.value === language.value)?.label ?? '');
const skip = ref(0);
watch(language, () => { skip.value = 0; });

// Jamais au serveur : la liste change à chaque proposition
const { data, error, refresh } = useAsyncData('lafia-traduire', async () => (language.value
  ? await $fetch<TextsToHelp>(`${apiBase}/community/texts`, { query: { language: language.value, skip: skip.value } })
  : null), { server: false, lazy: true, watch: [language, skip] });
const online = useOnline();
const failure = computed(() => (error.value ? errorKind(error.value.statusCode, online.value) : null));

/** Suite de la liste, relue depuis le haut. */
function next(): void {
  skip.value += STEP;
  window.scrollTo({ top: 0 });
}
async function retry(): Promise<void> {
  await refresh();
  if (error.value) throw error.value;
}

useSeoMeta({ title: () => texts.value.translateTitle, ogTitle: () => texts.value.translateTitle });
</script>

<template>
  <SitePage>
    <template #header><LaHeader back="/plus/aider" :title="texts.translateTitle"><template #actions><SosButton /></template></LaHeader></template>
    <LaEmpty v-if="!site.community" :title="texts.helpClosed" :level="2" />
    <div v-else class="flex max-w-text flex-col gap-group">
      <p>{{ texts.translateHelp }}</p>
      <LaField :label="texts.translateLanguage" bare><LaSelect v-model="language" :options="options" /></LaField>
      <template v-if="language">
        <LaError v-if="failure" :kind="failure" :retry="retry" />
        <template v-else-if="data">
          <TranslateCard v-for="item in data.texts" :key="`${language}.${item.entryId}.${item.path}`" :item="item" :language="language" :label="label" />
          <LaEmpty v-if="data.texts.length === 0" :title="texts.translateNone" :level="2" />
          <LaButton v-if="skip + STEP < data.total" variant="secondary" block @click="next">{{ texts.translateNext }}</LaButton>
        </template>
        <LaLoading v-else />
      </template>
    </div>
  </SitePage>
</template>
