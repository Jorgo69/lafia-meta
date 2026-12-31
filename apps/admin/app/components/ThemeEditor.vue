<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Couleurs du site : en changer une, voir le résultat dans les trois modes, et être arrêté si un texte devient illisible.
-->
<script setup lang="ts">
import { COLOR_GROUPS, COLOR_TOKENS } from '@lafia/ui/app/tokens/color-tokens';
import type { ColorChange } from '../../../web/shared/types/content';
import type { EntryData } from '#shared/types/admin';

defineProps<{ errors: Readonly<Record<string, string>> }>();
const model = defineModel<EntryData>({ required: true });
const colors = computed(() => (model.value.colors ?? []) as ColorChange[]);
const issues = computed(() => colorIssues(colors.value));

const adding = ref<string | null>(null);
const choices = computed(() => COLOR_GROUPS.flatMap((group) => group.tokens.map((token) => ({ value: token.name, label: `${group.title} : ${token.role}` }))).filter((option) => !colors.value.some((color) => color.name === option.value)));
const labelOf = (name: string): string => COLOR_GROUPS.flatMap((group) => group.tokens.filter((token) => token.name === name).map((token) => `${group.title} : ${token.role}`))[0] ?? name;

/** Remplace la liste des couleurs changées. */
function keep(next: ColorChange[]): void {
  model.value = { ...model.value, colors: next };
}

// Une couleur ajoutée part de sa valeur actuelle
watch(adding, (name) => {
  const token = COLOR_TOKENS.find((item) => item.name === name);
  if (token) keep([...colors.value, { name: token.name, light: token.light, dark: token.dark, sun: token.sun }]);
  adding.value = null;
});

/** Change une couleur dans un mode. */
function paint(name: string, mode: Mode, value: string): void {
  keep(colors.value.map((color) => (color.name === name ? { ...color, [mode]: value } : color)));
}

const SCHEMES = { light: 'light', dark: 'dark', sun: 'sun' } as const;
// Aperçu : les mêmes variables que le site, posées seulement dans son cadre
useHead({ style: () => [{ key: 'apercu', innerHTML: MODES.map((mode) => `[data-apercu="${mode}"][data-theme]{${colors.value.filter((color) => /^#[0-9a-f]{6}$/i.test(color[mode])).map((color) => `--la-${color.name}:${color[mode]}`).join(';')}}`).join('') }] });
</script>

<template>
  <div class="flex flex-col gap-group">
    <LaField :label="SCREEN.theme.add" bare><LaSelect v-model="adding" :options="choices" /></LaField>
    <LaEmpty v-if="colors.length === 0" :title="SCREEN.theme.none" :text="SCREEN.theme.noneHint" :level="2" />
    <section v-for="(color, index) in colors" :key="color.name" class="flex flex-col gap-near">
      <div class="flex flex-wrap items-center justify-between gap-near">
        <h2 class="font-bold">{{ labelOf(color.name) }}</h2>
        <LaButton size="sm" variant="secondary" icon="undo-2" @click="keep(colors.filter((item) => item.name !== color.name))">{{ SCREEN.theme.reset }}</LaButton>
      </div>
      <div class="grid gap-x-stack tablet:grid-cols-3">
        <ColorField v-for="mode in MODES" :key="mode" :label="SCREEN.theme.modes[mode]" :model-value="color[mode]" :error="errors[`colors.${index}.${mode}`]" @update:model-value="paint(color.name, mode, $event)" />
      </div>
    </section>
    <LaMessage v-for="issue in issues" :key="`${issue.name}-${issue.mode}`" tone="danger" :title="fillText(SCREEN.theme.unreadable, { one: issue.role, other: issue.other, mode: SCREEN.theme.modes[issue.mode] })" :text="fillText(SCREEN.theme.ratio, { ratio: issue.ratio.toFixed(1) })" />

    <section class="flex flex-col gap-inner">
      <h2 class="text-section font-bold">{{ SCREEN.theme.preview }}</h2>
      <div class="grid gap-inner desktop:grid-cols-3">
        <div v-for="mode in MODES" :key="mode" :data-theme="SCHEMES[mode]" :data-apercu="mode" class="stroke-surface flex flex-col gap-inner overflow-hidden rounded-xl bg-page p-inner text-ink">
          <p class="rounded-lg bg-brand p-inner text-section font-bold text-on-brand">{{ SCREEN.theme.modes[mode] }}</p>
          <p>{{ SCREEN.theme.sample }}</p>
          <p class="text-muted">{{ SCREEN.theme.sampleHint }}</p>
          <LaButton block>{{ SCREEN.theme.sampleAction }}</LaButton>
          <LaButton block variant="secondary">{{ SCREEN.theme.sampleOther }}</LaButton>
          <LaMessage tone="success" :title="SCREEN.theme.sampleDone" />
        </div>
      </div>
    </section>
  </div>
</template>
