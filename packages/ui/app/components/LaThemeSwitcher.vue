<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Choix de l'affichage : automatique, clair, sombre ou plein soleil. Flèches du clavier acceptées ; appliqué tout de suite et gardé sur l'appareil.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 13:11 (dessin confié à LaSegmented)
-->
<script setup lang="ts">
import { ThemeMode } from '../enums/ThemeMode';
import type { ChoiceOption } from '../utils/choice-option';

const texts = useUiTexts();
const { mode, setMode } = useTheme();
const selected = computed({ get: () => mode.value, set: setMode });

const options = computed<ChoiceOption<ThemeMode>[]>(() => [
  { value: ThemeMode.System, label: texts.value.themeSystem, icon: 'sun-moon' },
  { value: ThemeMode.Light, label: texts.value.themeLight, icon: 'sun-medium' },
  { value: ThemeMode.Dark, label: texts.value.themeDark, icon: 'moon' },
  { value: ThemeMode.Sun, label: texts.value.themeSun, icon: 'sun' },
]);
</script>

<template>
  <LaSegmented v-model="selected" :label="texts.themeLabel" :options="options" />
</template>
