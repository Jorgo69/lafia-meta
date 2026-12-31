<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Numéro béninois : écrit par paires, +229 déjà posé, ancien numéro à 8 chiffres complété avec 01. Rend le numéro complet (« +2290197123456 ») ou vide.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
-->
<script setup lang="ts">
withDefaults(defineProps<{ disabled?: boolean }>(), { disabled: false });

const model = defineModel<string>({ default: '' });
const texts = useUiTexts();
const field = useField();
const typed = ref(formatBeninPhone(model.value));

field.validate(() => {
  if (typed.value === '') return field.required.value ? texts.value.required : undefined;

  return toBeninE164(typed.value) === '' ? texts.value.phoneInvalid : undefined;
});

// Valeur posée par l'écran (brouillon retrouvé, formulaire vidé) : l'affichage suit
watch(model, (value) => {
  if (value !== toBeninE164(typed.value)) typed.value = formatBeninPhone(value);
});

/** Met en forme à chaque frappe ; une lettre n'entre pas et le champ dit pourquoi. */
function onInput(event: Event): void {
  const target = event.target as HTMLInputElement;
  if (/[^\d\s+().-]/.test(target.value)) field.flash(texts.value.digitsOnly);
  typed.value = rewriteInput(target, formatBeninPhone, /\d/);
  model.value = toBeninE164(typed.value);
}

/** À la sortie, un ancien numéro est complété sous les yeux de la personne. */
function onBlur(): void {
  if (typed.value === '') return;
  if (isOldBeninPhone(typed.value)) {
    typed.value = formatBeninPhone(model.value);
    field.flash(texts.value.phoneCompleted);
  }
  field.touch();
}
</script>

<template>
  <div :class="fieldClass({ invalid: field.invalid.value, disabled })" class="flex h-control items-center gap-near px-inner">
    <span class="font-bold text-muted" aria-hidden="true">{{ BENIN_DIAL_CODE }}</span>
    <input
      :id="field.id"
      :value="typed"
      type="tel"
      autocomplete="tel-national"
      :disabled="disabled"
      :aria-required="field.required.value || undefined"
      :aria-invalid="field.invalid.value || undefined"
      :aria-describedby="field.describedBy.value"
      :class="FIELD_INNER"
      @input="onInput"
      @blur="onBlur"
    >
  </div>
</template>
