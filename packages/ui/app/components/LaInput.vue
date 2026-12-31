<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Champ d'une ligne : texte, e-mail, adresse web, mot de passe ou chiffres. Règle le bon clavier, contrôle la saisie, s'efface d'un appui.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import { IconSize } from '../enums/IconSize';
import { InputKind } from '../enums/InputKind';
import type { IconName } from '../tokens/icons.generated';

const props = withDefaults(defineProps<{
  kind?: InputKind;
  icon?: IconName | undefined;
  placeholder?: string | undefined;
  disabled?: boolean;
  maxlength?: number | undefined;
  /** Remplissage automatique du téléphone (« name », « email »). */
  autocomplete?: string;
  /** Bouton pour tout effacer. */
  clearable?: boolean;
}>(), { kind: InputKind.Text, icon: undefined, placeholder: undefined, disabled: false, maxlength: undefined, autocomplete: 'off', clearable: false });

const model = defineModel<string>({ default: '' });
const texts = useUiTexts();
const field = useField();
const input = ref<HTMLInputElement>();
const revealed = ref(false);

const type = computed(() => {
  if (props.kind === InputKind.Digits) return 'text';

  return props.kind === InputKind.Password && revealed.value ? 'text' : props.kind;
});

field.validate(() => {
  const issue = fieldIssue(model.value, props.kind, field.required.value);
  if (issue === null) return undefined;

  return { required: texts.value.required, email: texts.value.emailInvalid, url: texts.value.urlInvalid }[issue];
});

/** Garde la saisie ; en mode chiffres, retire le reste et dit pourquoi. */
function onInput(event: Event): void {
  const target = event.target as HTMLInputElement;
  if (props.kind !== InputKind.Digits) {
    model.value = target.value;

    return;
  }
  if (/[^\d\s]/.test(target.value)) field.flash(texts.value.digitsOnly);
  model.value = rewriteInput(target, (text) => text.replace(/\D/g, ''), /\d/);
}

/** Un champ traversé sans rien écrire ne se plaint pas ; l'oubli se dit à l'envoi. */
function onBlur(): void {
  if (model.value.trim() !== '') field.touch();
}

/** Vide le champ et rend la main au clavier. */
function clear(): void {
  model.value = '';
  input.value?.focus();
}
</script>

<template>
  <div :class="fieldClass({ invalid: field.invalid.value, disabled })" class="flex h-control items-center gap-near pe-tight ps-inner">
    <LaIcon v-if="icon" :name="icon" :size="IconSize.Small" class="text-muted" />
    <input
      :id="field.id"
      ref="input"
      :value="model"
      :type="type"
      :inputmode="kind === InputKind.Digits ? 'numeric' : undefined"
      :autocomplete="autocomplete"
      :placeholder="placeholder"
      :maxlength="maxlength"
      :disabled="disabled"
      :aria-required="field.required.value || undefined"
      :aria-invalid="field.invalid.value || undefined"
      :aria-describedby="field.describedBy.value"
      :class="FIELD_INNER"
      @input="onInput"
      @blur="onBlur"
    >
    <LaIconButton v-if="clearable && model !== '' && !disabled" icon="x" :label="texts.clear" size="sm" @click="clear" />
    <LaIconButton v-if="kind === InputKind.Password && !disabled" :icon="revealed ? 'eye-off' : 'eye'" :label="revealed ? texts.hidePassword : texts.showPassword" size="sm" @click="revealed = !revealed" />
  </div>
</template>
