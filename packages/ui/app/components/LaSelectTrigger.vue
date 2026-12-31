<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Bouton de LaSelect : ressemble à un champ, montre le choix fait. Lu avec le libellé du champ puis sa valeur.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import type { ChoiceOption } from '../utils/choice-option';

defineProps<{ option: ChoiceOption | undefined; placeholder: string | undefined; disabled: boolean; open: boolean }>();
const texts = useUiTexts();
const field = useField();
const valueId = `${field.id}-value`;
</script>

<template>
  <button
    :id="field.id"
    type="button"
    role="combobox"
    aria-haspopup="dialog"
    :aria-expanded="open"
    :aria-labelledby="field.labelId ? `${field.labelId} ${valueId}` : valueId"
    :aria-describedby="field.describedBy.value"
    :aria-required="field.required.value || undefined"
    :aria-invalid="field.invalid.value || undefined"
    :disabled="disabled"
    :class="fieldClass({ invalid: field.invalid.value, disabled })"
    class="flex min-h-control items-center gap-near px-inner py-near text-start"
  >
    <LaIcon v-if="option?.icon" :name="option.icon" />
    <span :id="valueId" class="min-w-0 flex-1" :class="{ 'text-muted': !option }">{{ option?.label ?? placeholder ?? texts.choose }}</span>
    <LaIcon name="chevron-down" class="text-muted" />
  </button>
</template>
