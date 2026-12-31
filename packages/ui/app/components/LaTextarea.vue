<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Texte long : grandit avec ce qui est écrit, puis défile. Avec un maximum, le compteur s'affiche dès la première lettre.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
-->
<script setup lang="ts">
const props = withDefaults(defineProps<{
  placeholder?: string | undefined;
  disabled?: boolean;
  maxlength?: number | undefined;
}>(), { placeholder: undefined, disabled: false, maxlength: undefined });

const model = defineModel<string>({ default: '' });
const texts = useUiTexts();
const field = useField();

field.validate(() => (field.required.value && model.value.trim() === '' ? texts.value.required : undefined));
watchEffect(() => {
  if (props.maxlength !== undefined) field.count({ current: model.value.length, max: props.maxlength });
});
</script>

<template>
  <textarea
    :id="field.id"
    v-model="model"
    :placeholder="placeholder"
    :disabled="disabled"
    :maxlength="maxlength"
    :aria-required="field.required.value || undefined"
    :aria-invalid="field.invalid.value || undefined"
    :aria-describedby="field.describedBy.value"
    :class="fieldClass({ invalid: field.invalid.value, disabled })"
    class="field-sizing-content block max-h-lines-max min-h-lines resize-none px-inner py-item placeholder:text-muted"
    @blur="model.trim() !== '' && field.touch()"
  />
</template>
