<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Éditeur d'un élément : ses champs, l'aperçu, la confirmation, l'historique. Le formulaire suit ce que décrit l'API.
-->
<script setup lang="ts">
import { publishIssue, type Block } from '@lafia/ui/app/utils/blocks';
import { WorkStatus } from '@lafia/ui/app/enums/WorkStatus';
import type { ColorChange } from '../../../../../web/shared/types/content';
import type { Entry, EntryData } from '#shared/types/admin';

// Un élément, une page : l'éditeur repart de zéro quand l'adresse change
definePageMeta({ key: (route) => route.fullPath });
const route = useRoute();
const id = String(route.params.id);
const isNew = id === NEW_ENTRY;
const { can } = useSession();
const texts = useAdminTexts();
const { siteUrl } = useRuntimeConfig().public;
const { typeOf } = await useSchema();
const type = typeOf(String(route.params.type));
const { entry, data, dirty, message, errors, receive, save, publish, change, confirm, remove } = useEntryEditor(type, id);
const { asking, leave } = useLeaveGuard(dirty);

const loaded = isNew ? null : useResource<Entry>(`entries/${id}`);
if (loaded) watch(loaded.data, (found) => { if (found && !dirty.value) receive(found); }, { immediate: true });

const blocksField = type.fields.find((field) => field.kind === 'blocks');
const blocks = computed(() => (blocksField ? data.value[blocksField.name] as Block[] : null));
/** Ce qui empêche de publier, dit avant même d'essayer. */
const blocked = computed(() => {
  if (!can('publish')) return SCREEN.editor.cannotPublish;
  if (entry.value?.status === 'archived') return SCREEN.editor.archived;
  if (type.type === 'theme' && colorIssues((data.value.colors ?? []) as ColorChange[]).length > 0) return SCREEN.theme.blocked;
  const issue = blocks.value ? publishIssue(blocks.value) : null;

  return issue === null ? '' : { empty: texts.value.issueEmpty, incomplete: texts.value.issueIncomplete, noSource: texts.value.issueNoSource }[issue];
});
const cannotConfirm = computed(() => {
  if (!can('confirm')) return SCREEN.confirm.forbidden;

  return dirty.value || entry.value?.status !== 'published' ? SCREEN.confirm.publishFirst : '';
});

/** Remet une ancienne version dans l'éditeur. */
function restore(old: EntryData): void {
  data.value = fillData(type.fields, old);
}
</script>

<template>
  <AdminPage :title="isNew ? SCREEN.editor.create : entryName(type, data)" :name="type.single ? SCREEN.menu.contents : type.label" :back="type.single ? '/contenus' : `/contenus/${type.type}`" :waiting="loaded?.waiting.value ?? false" :failure="loaded?.failure.value ?? null" v-bind="loaded ? { retry: loaded.retry } : {}">
    <LaMessage v-if="message" tone="danger" role="alert" :title="message" />
    <LaMessage v-if="!can('edit')" tone="info" :title="SCREEN.editor.readOnly" />
    <div class="grid items-start gap-group" :class="{ 'desktop:grid-cols-lead': type.type !== 'theme' }">
      <fieldset class="flex min-w-0 flex-col gap-near" :disabled="!can('edit')">
        <TextsEditor v-if="type.type === 'texts'" v-model="data" :errors="errors" />
        <ThemeEditor v-else-if="type.type === 'theme'" v-model="data" :errors="errors" />
        <FieldControl v-for="field in type.fields" v-else :key="field.name" v-model="data[field.name]" :field="field" :path="field.name" :errors="errors" />
      </fieldset>
      <aside class="flex min-w-0 flex-col gap-stack">
        <EntryConfirm v-if="type.confirmed && entry?.published" :checked-on="entry.checkedOn" :blocked="cannotConfirm" :help="type.help" :confirm="confirm" :fail-text="message" />
        <LaButton v-if="entry?.published && entry.status !== 'archived'" variant="secondary" icon="external-link" block :to="siteUrl + sitePage(type.type, entry.slug, entry.published)">{{ SCREEN.editor.seeOnSite }}</LaButton>
        <EntryDanger v-if="entry" :entry="entry" :single="type.single" :can-edit="can('edit')" :can-publish="can('publish')" :change="change" :remove="remove" :fail-text="message" />
        <EntryHistory v-if="entry" :revisions="entry.revisions" :can-edit="can('edit')" @restore="restore" />
      </aside>
    </div>
    <section v-if="blocks && blocks.length > 0" class="flex max-w-text flex-col gap-inner" data-preview>
      <h2 class="text-section font-bold">{{ SCREEN.editor.preview }}</h2>
      <div class="stroke-surface flex flex-col gap-stack rounded-xl bg-page p-inner"><LaBlockView v-for="block in blocks" :key="block.id" :block="block" :level="3" /></div>
    </section>
    <LaSaveBar v-if="can('edit') || can('publish')" :status="entry ? STATUS[entry.status] : WorkStatus.Draft" :dirty="dirty || isNew" :blocked="blocked" :fail-text="message" :save="save" :publish="publish" />
    <LaConfirm v-model:open="asking" :title="SCREEN.editor.leaveTitle" :text="SCREEN.editor.leaveText" :confirm-label="SCREEN.editor.leave" :done-label="SCREEN.editor.left" icon="arrow-right" :action="leave" />
  </AdminPage>
</template>
