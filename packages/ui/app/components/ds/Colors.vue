<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 11:45
 @ Description: Catalogue : chaque couleur dans le thème affiché, avec son rôle, sa valeur et son contraste mesuré.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 14:44 (lot 4 : tailles nommées)
-->
<script setup lang="ts">
import { COLOR_GROUPS, COLOR_TOKENS, type ColorToken } from '../../tokens/color-tokens';
import { contrastRatio } from '../../tokens/contrast';

const { applied } = useTheme();
const TEXTS = new Set(COLOR_GROUPS.find((group) => group.title === 'Textes')?.tokens.map((token) => token.name));

/** Valeur de la couleur associée, dans le thème affiché. */
function pair(token: ColorToken): string | undefined {
  return COLOR_TOKENS.find((other) => other.name === token.on)?.[applied.value];
}

/** Pastille : un texte se montre écrit sur son fond, un fond avec son texte, un trait sans lettre. */
function swatch(token: ColorToken): { background: string; color: string; sample: boolean } {
  const own = `var(--la-${token.name})`;
  const other = `var(--la-${token.on ?? token.name})`;
  const isText = TEXTS.has(token.name);

  return { background: isText ? other : own, color: isText ? own : other, sample: token.on !== undefined && token.min !== 3 };
}

/** Contraste avec la couleur associée, écrit à la française ; vide si rien à comparer. */
function contrast(token: ColorToken): string {
  const other = pair(token);

  return other === undefined ? '' : contrastRatio(token[applied.value], other).toFixed(1).replace('.', ',');
}
</script>

<template>
  <DsSection id="couleurs" title="Couleurs" hint="Chaque couleur porte un rôle. Le nombre est le contraste mesuré avec le texte ou le fond qui l'accompagne : 4,5 au minimum pour un texte.">
    <div v-for="group in COLOR_GROUPS" :key="group.title">
      <h3 class="mb-inner text-section font-bold">{{ group.title }}</h3>
      <ul class="grid gap-x-stack gap-y-inner tablet:grid-cols-2 desktop:grid-cols-4">
        <li v-for="token in group.tokens" :key="token.name" class="flex items-center gap-item">
          <!-- Seule exception au « jamais de style en ligne » : la page montre la valeur elle-même -->
          <span class="grid h-square w-finder shrink-0 place-items-center rounded-md border border-line font-bold" :style="{ background: swatch(token).background, color: swatch(token).color }"><span v-if="swatch(token).sample" aria-hidden="true">Aa</span></span>
          <span class="min-w-0 text-support">
            <span class="block font-bold">{{ token.name }}</span>
            <span class="block text-muted">{{ token.role }}</span>
            <span class="block text-muted">{{ token[applied] }}<template v-if="token.on">, {{ contrast(token) }}</template></span>
          </span>
        </li>
      </ul>
    </div>
  </DsSection>
</template>
