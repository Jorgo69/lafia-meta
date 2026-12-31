<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Entoure un champ : libellé et aide au-dessus, erreur et compteur en dessous. La ligne de l'erreur est réservée : l'écart entre deux champs est toujours le même et rien ne bouge.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
-->
<script setup lang="ts">
import { IconSize } from '../enums/IconSize';
import { FIELD_KEY, FORM_KEY } from '../composables/useField';
import { FLASH_DURATION_MS } from '../tokens/behavior';

const props = withDefaults(defineProps<{
  label: string;
  help?: string | undefined;
  /** Erreur venue de l'API, déjà traduite ; passe avant celle trouvée par le champ. */
  error?: string | undefined;
  /** Un champ est obligatoire sauf mention contraire, et c'est « facultatif » qui s'affiche. */
  optional?: boolean;
  /** Libellé lu mais pas affiché. */
  hideLabel?: boolean;
  /** Filtre ou réglage : ni message ni obligation, donc aucune place réservée. */
  bare?: boolean;
  /** Groupe de choix : le libellé nomme le groupe au lieu d'un champ unique. */
  group?: boolean;
}>(), { help: undefined, error: undefined, optional: false, hideLabel: false, bare: false, group: false });

/** Durée d'un message passager, le temps de le lire. */

const texts = useUiTexts();
const id = useId();
const labelId = `${id}-label`;
const helpId = `${id}-help`;
const messageId = `${id}-message`;

const touched = ref(false);
const flashed = ref('');
const counter = ref<{ current: number; max: number }>();
// La règle est posée par le champ ; relue dès que sa valeur change, l'erreur part donc toute seule
const rule = shallowRef<() => string | undefined>(() => undefined);
const issue = computed(() => props.error || (touched.value ? rule.value() : undefined) || '');
const invalid = computed(() => issue.value !== '');
const message = computed(() => issue.value || flashed.value);

let timer: ReturnType<typeof setTimeout> | undefined;

/** Montre un message court sous le champ. */
function flash(text: string): void {
  clearTimeout(timer);
  flashed.value = text;
  timer = setTimeout(() => { flashed.value = ''; }, FLASH_DURATION_MS);
}

// À l'envoi, le formulaire demande à chaque champ de montrer ce qui ne va pas
const leave = inject(FORM_KEY, null)?.(() => {
  touched.value = true;

  return !invalid.value;
});

onBeforeUnmount(() => {
  clearTimeout(timer);
  leave?.();
});

provide(FIELD_KEY, {
  id,
  labelId,
  label: toRef(props, 'label'),
  describedBy: computed(() => [props.help ? helpId : '', props.bare ? '' : messageId].filter(Boolean).join(' ') || undefined),
  invalid,
  required: computed(() => !props.optional && !props.bare),
  flash,
  validate: (next) => { rule.value = next; },
  touch: () => { touched.value = true; },
  count: (value) => { counter.value = value; },
});
</script>

<template>
  <div class="flex min-w-0 flex-col gap-near">
    <div :class="{ 'sr-only': hideLabel }">
      <component :is="group ? 'span' : 'label'" :id="labelId" :for="group ? undefined : id" class="block font-bold">
        {{ label }} <span v-if="optional" class="text-support font-normal text-muted">({{ texts.optional }})</span>
      </component>
      <p v-if="help" :id="helpId" class="mt-tight text-support text-muted">{{ help }}</p>
    </div>
    <slot />
    <!-- Une ligne réservée ; un message plus long s'affiche quand même en entier -->
    <div v-if="!bare" class="flex min-h-mark items-start justify-between gap-item text-support">
      <p :id="messageId" aria-live="polite" class="flex items-start gap-near" :class="invalid ? 'text-on-danger' : 'text-muted'">
        <LaIcon v-if="invalid" name="circle-x" :size="IconSize.Small" class="mt-px" />
        <LaIcon v-else-if="flashed" name="info" :size="IconSize.Small" class="mt-px" />
        <span>{{ message }}</span>
      </p>
      <span v-if="counter && counter.current > 0" class="shrink-0 text-caption text-muted">{{ fillText(texts.counter, counter) }}</span>
    </div>
  </div>
</template>
