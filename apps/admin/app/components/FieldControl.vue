<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Un champ de contenu, dessiné selon sa nature. S'appelle lui-même pour les lignes qui ont leurs propres champs.
-->
<script setup lang="ts">
import { InputKind } from '@lafia/ui/app/enums/InputKind';
import type { Block } from '@lafia/ui/app/utils/blocks';
import type { ContentField, EntryData } from '#shared/types/admin';

const props = defineProps<{
  field: ContentField;
  /** Adresse du champ, celle qu'utilise l'API pour dire un problème (« steps.0.title »). */
  path: string;
  errors: Readonly<Record<string, string>>;
}>();
const model = defineModel<unknown>({ required: true });

const { options } = useReferences(() => [props.field]);
const error = computed(() => props.errors[props.path]);
const text = computed(() => String(model.value ?? ''));
const list = computed(() => (model.value ?? []) as string[]);
/** Choix d'une liste : le premier vide un champ facultatif. */
const choices = computed(() => [
  ...(props.field.required ? [] : [{ value: '', label: SCREEN.fields.none }]),
  ...(props.field.of ? options.value[props.field.of] ?? [] : PICTURES[props.field.kind] ?? []),
]);

/** Coche ou décoche un lien, sans changer l'ordre des autres. */
function toggle(slug: string, chosen: boolean): void {
  model.value = chosen ? [...list.value, slug] : list.value.filter((item) => item !== slug);
}
</script>

<template>
  <LaSwitch v-if="field.kind === 'boolean'" :model-value="model === true" :label="field.label" :hint="field.help || undefined" @update:model-value="model = $event" />

  <div v-else-if="field.kind === 'blocks'" class="flex flex-col gap-inner">
    <h2 class="text-section font-bold">{{ field.label }}</h2>
    <LaMessage v-if="error" tone="danger" :title="error" />
    <LaBlockEditor :model-value="(model as Block[])" @update:model-value="model = $event" />
  </div>

  <LaField v-else-if="field.kind === 'references'" :label="field.label" :help="field.help || undefined" :error="error" :optional="!field.required" group>
    <div class="grid gap-x-stack tablet:grid-cols-2">
      <LaCheckbox v-for="option in options[field.of ?? '']" :key="option.value" :label="option.label" :model-value="list.includes(option.value)" @update:model-value="toggle(option.value, $event)" />
    </div>
  </LaField>

  <LaField v-else-if="field.kind === 'rows'" :label="field.label" :help="field.help || undefined" :error="error" :optional="!field.required" group>
    <LaItemsEditor :model-value="(model as EntryData[])" :name="field.label" :create="() => fillData(field.fields, {})" @update:model-value="model = $event">
      <template #default="{ item, index, update }">
        <FieldControl v-for="inner in field.fields" :key="inner.name" :field="inner" :path="`${path}.${index}.${inner.name}`" :errors="errors" :model-value="item[inner.name]" @update:model-value="update({ ...item, [inner.name]: $event })" />
      </template>
    </LaItemsEditor>
  </LaField>

  <LaField v-else-if="field.kind === 'lines' || field.kind === 'phones'" :label="field.label" :help="field.help || undefined" :error="error" :optional="!field.required" group>
    <LaItemsEditor :model-value="list" :name="field.kind === 'phones' ? SCREEN.fields.phone : SCREEN.fields.line" :create="() => ''" @update:model-value="model = $event">
      <template #default="{ item, index, label, update }"><LaField :label="label" hide-label :error="errors[`${path}.${index}`]"><LaInput :model-value="item" @update:model-value="update($event)" /></LaField></template>
    </LaItemsEditor>
  </LaField>

  <LaField v-else :label="field.label" :help="field.help || undefined" :error="error" :optional="!field.required">
    <LaTextarea v-if="field.kind === 'longText'" :model-value="text" @update:model-value="model = $event" />
    <LaSelect v-else-if="['icon', 'illustration', 'tint', 'reference'].includes(field.kind)" :model-value="text" :options="choices" @update:model-value="model = $event ?? ''" />
    <LaInput v-else :model-value="text" :kind="field.kind === 'url' ? InputKind.Url : InputKind.Text" @update:model-value="model = $event" />
  </LaField>
</template>
