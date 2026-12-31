<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Grande recherche de l'accueil : écrire ou parler, avec des propositions pendant la frappe, sans se soucier des accents. L'écoute de la voix est menée par l'écran.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 17:30 (lot 4 : tailles nommées ; écrans, lot A)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import { IconSize } from '../enums/IconSize';
import { ButtonSize } from '../enums/ButtonSize';
import { ButtonVariant } from '../enums/ButtonVariant';
import { SEARCH_MAX_LENGTH } from '../tokens/behavior';
import type { ChoiceOption } from '../utils/choice-option';

const props = withDefaults(defineProps<{
  label: string;
  placeholder: string;
  /** Propositions possibles ; seules celles qui correspondent s'affichent. */
  options?: readonly ChoiceOption[];
  /** Montre le micro ; à activer seulement si l'appareil sait écouter. */
  voice?: boolean;
  listening?: boolean;
}>(), { options: () => [], voice: false, listening: false });

const emit = defineEmits<{ search: [query: string]; pick: [value: string]; voice: [] }>();
const model = defineModel<string>({ default: '' });

/** Assez pour choisir, assez peu pour rester au-dessus du clavier du téléphone. */
const MAX_SHOWN = 5;

const texts = useUiTexts();
const id = useId();
const input = ref<HTMLInputElement>();
const open = ref(false);
const active = ref(-1);
const query = computed(() => model.value.trim());
const shown = computed(() => filterOptions(props.options, query.value).slice(0, MAX_SHOWN));
const listed = computed(() => open.value && shown.value.length > 0);
const nothing = computed(() => open.value && query.value !== '' && props.options.length > 0 && shown.value.length === 0);

watch(model, () => { active.value = -1; });

/** Choisit une proposition et referme la liste. */
function pick(option: ChoiceOption): void {
  model.value = option.label;
  open.value = false;
  emit('pick', option.value);
}

/** Entrée ou loupe : la proposition surlignée, sinon la recherche libre ; vide, on rend la main au champ. */
function submit(): void {
  const option = listed.value ? shown.value[active.value] : undefined;
  if (option) return pick(option);
  if (query.value === '') return input.value?.focus();
  open.value = false;
  emit('search', query.value);
}

/** Flèches : parcourt les propositions en boucle. */
function move(step: 1 | -1): void {
  open.value = true;
  const total = shown.value.length;
  if (total > 0) active.value = active.value < 0 && step < 0 ? total - 1 : (active.value + step + total) % total;
}

/** Efface et rend la main au clavier. */
function clear(): void {
  model.value = '';
  input.value?.focus();
}
</script>

<template>
  <form role="search" class="relative" @submit.prevent="submit">
    <div :class="fieldClass({ invalid: false, disabled: false })" class="flex h-finder items-center gap-near rounded-xl pe-near ps-inner">
      <input
        :id="id"
        ref="input"
        v-model="model"
        type="text"
        role="combobox"
        enterkeyhint="search"
        autocomplete="off"
        :maxlength="SEARCH_MAX_LENGTH"
        aria-autocomplete="list"
        :aria-label="label"
        :placeholder="listening ? texts.listening : placeholder"
        :aria-expanded="listed"
        :aria-controls="listed ? `${id}-list` : undefined"
        :aria-activedescendant="listed && active >= 0 ? `${id}-${active}` : undefined"
        :class="FIELD_INNER"
        @input="open = true"
        @focus="open = true"
        @blur="open = false"
        @keydown.down.prevent="move(1)"
        @keydown.up.prevent="move(-1)"
        @keydown.esc="open = false"
      >
      <!-- Le micro laisse sa place à la croix dès qu'on écrit : le texte garde de la largeur au téléphone -->
      <LaIconButton v-if="model !== '' && !listening" icon="x" :label="texts.clear" :size="ButtonSize.Small" @click="clear" />
      <LaIconButton v-if="voice && (listening || model === '')" :icon="listening ? 'pause' : 'mic'" :label="listening ? texts.stopListening : texts.speak" :variant="ButtonVariant.Accent" :size="ButtonSize.Small" @click="$emit('voice')" />
      <LaIconButton icon="search" :label="texts.search" :variant="ButtonVariant.Primary" :size="ButtonSize.Small" type="submit" />
    </div>
    <span class="sr-only" role="status">{{ listening ? texts.listening : '' }}</span>
    <!-- mousedown.prevent : le champ garde le curseur, l'appui sur une proposition compte -->
    <ul v-if="listed" :id="`${id}-list`" role="listbox" :aria-label="label" :class="FLOATING" class="absolute inset-x-0 top-full mt-near animate-appear" @mousedown.prevent>
      <li v-for="(option, index) in shown" :id="`${id}-${index}`" :key="option.value" role="option" :aria-selected="index === active" :data-highlighted="index === active ? '' : undefined" :class="OPTION_ROW" @mousemove="active = index" @click="pick(option)">
        <LaIcon v-if="option.icon" :name="option.icon" />
        <span class="min-w-0 flex-1">{{ option.label }}<span v-if="option.hint" class="mt-tight block text-support text-muted">{{ option.hint }}</span></span>
        <LaIcon name="chevron-right" :size="IconSize.Small" class="text-muted" />
      </li>
    </ul>
    <p v-else-if="nothing" role="status" :class="cn(FLOATING, 'absolute inset-x-0 top-full mt-near p-inner')">{{ fillText(texts.noResult, { query }) }}</p>
  </form>
</template>
