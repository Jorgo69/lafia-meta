<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 21:00
 @ Description: Plus : langue et affichage, fiches gardées, autres pages, et tout effacer.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 19:36 (lot F)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
const [site, content] = await Promise.all([useSite(), useContent('more')]);
const more = content.data;
const { waiting, failure, retry } = useContentState(content);
const texts = useWebTexts();
const ui = useUiTexts();
const language = useLanguage();
const languages = useLanguageOptions(site);
const { paths } = useKeptGuides();
// Le nom du menu tient le titre pendant le chargement
const title = computed(() => more.value?.title ?? site.value.menu.find((entry) => entry.to === '/plus')?.label ?? '');
const keptHint = computed(() => (paths.value.length === 1 ? texts.value.oneKept : fillText(texts.value.keptCount, { count: paths.value.length })));

useSeoMeta({ title, ogTitle: title });
</script>

<template>
  <SitePage>
    <template #header><LaHeader :title="title" :illustration="more?.illustration"><template #actions><SosButton /></template></LaHeader></template>

    <div class="grid items-start gap-group desktop:grid-cols-2">
      <section class="flex flex-col gap-stack">
        <h2 class="text-section font-bold">{{ texts.settings }}</h2>
        <LaField v-if="site.languages.length > 1" :label="ui.language" bare><LaSelect v-model="language" :options="languages" /></LaField>
        <LaField :label="ui.themeLabel" :help="texts.themeHint" bare group><LaThemeSwitcher /></LaField>
      </section>
      <section class="flex flex-col gap-inner">
        <h2 class="text-section font-bold">{{ texts.mine }}</h2>
        <LaList :label="texts.mine"><LaRow :title="texts.keptTitle" :hint="paths.length > 0 ? keptHint : texts.keptNone" icon="bookmark" tint="yellow" to="/plus/fiches" /></LaList>
        <ForgetMe />
        <InstallApp />
      </section>
      <template v-if="more">
        <section v-for="group in more.groups" :key="group.title" class="flex flex-col gap-inner">
          <h2 class="text-section font-bold">{{ group.title }}</h2>
          <LaList :label="group.title"><LaRow v-for="link in group.links" :key="link.to" v-bind="link" /></LaList>
        </section>
      </template>
      <LaLoading v-else-if="waiting" />
      <LaError v-else-if="failure" :kind="failure" :retry="retry" />
    </div>
  </SitePage>
</template>
