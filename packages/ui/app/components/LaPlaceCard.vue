<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 14:44
 @ Description: Carte d'un lieu de l'annuaire (pharmacie, commissariat, hôpital) : ouvert ou fermé, distance, appeler, y aller.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 20:10 (écrans, lot D)
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
-->
<script setup lang="ts">
import { BadgeTone } from '../enums/BadgeTone';
import { ButtonSize } from '../enums/ButtonSize';
import { ButtonVariant } from '../enums/ButtonVariant';
import type { Tint } from '../enums/Tint';
import type { IconName } from '../tokens/icons.generated';

withDefaults(defineProps<{
  name: string;
  address: string;
  icon: IconName;
  tint: Tint;
  /** Ouvert en ce moment ; non renseigné : on ne dit rien plutôt que de se tromper. */
  isOpen?: boolean | undefined;
  distance?: string | undefined;
  /** Numéros, prêts à afficher ; avec plusieurs, chacun a son bouton. */
  phones?: readonly string[];
  /** Adresse de l'itinéraire. */
  mapTo?: string | undefined;
}>(), { isOpen: undefined, distance: undefined, phones: () => [], mapTo: undefined });

const texts = useUiTexts();
</script>

<template>
  <LaCard :title="name" :hint="address" :icon="icon" :tint="tint">
    <template v-if="isOpen !== undefined || distance" #badges>
      <LaBadge v-if="isOpen !== undefined" :label="isOpen ? texts.openNow : texts.closedNow" :tone="isOpen ? BadgeTone.Success : BadgeTone.Danger" :icon="isOpen ? 'circle-check' : 'circle-x'" />
      <LaBadge v-if="distance" :label="distance" icon="map-pin" />
    </template>
    <template v-if="phones.length > 0 || mapTo" #actions>
      <!-- Le nom du lieu est lu avec l'action : dix boutons « Appeler » ne se distinguent pas à l'oreille -->
      <LaButton v-for="phone in phones" :key="phone" :to="`tel:${phone.replace(/\s/g, '')}`" icon="phone" :size="ButtonSize.Small" :variant="ButtonVariant.Secondary"><template v-if="phones.length > 1"><span class="sr-only">{{ texts.call }} </span><bdi dir="ltr">{{ phone }}</bdi></template><template v-else>{{ texts.call }}</template><span class="sr-only"> {{ name }}</span></LaButton>
      <LaButton v-if="mapTo" :to="mapTo" icon="map-pin" :size="ButtonSize.Small" :variant="ButtonVariant.Secondary">{{ texts.goThere }}<span class="sr-only"> {{ name }}</span></LaButton>
    </template>
  </LaCard>
</template>
