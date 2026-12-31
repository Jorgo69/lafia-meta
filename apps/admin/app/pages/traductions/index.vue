<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Langues à traduire et leur avancement.
-->
<script setup lang="ts">
import type { Overview } from '#shared/types/admin';

definePageMeta({ allow: 'translate' });
const { data, waiting, failure, retry } = useResource<Overview>('overview');
</script>

<template>
  <AdminPage :title="SCREEN.menu.translations" :name="SCREEN.name" :waiting="waiting" :failure="failure" :retry="retry">
    <LaEmpty v-if="data?.languages.length === 0" :title="SCREEN.translations.noLanguage" :text="SCREEN.translations.noLanguageHint" :level="2" />
    <div class="grid gap-item desktop:grid-cols-2">
      <LaCard v-for="language in data?.languages" :key="language.code" :title="language.label" icon="languages" :to="`/traductions/${language.code}`" :level="2">
        <LaProgress :label="SCREEN.translations.validated" :value="language.valid" :max="language.total" />
      </LaCard>
    </div>
  </AdminPage>
</template>
