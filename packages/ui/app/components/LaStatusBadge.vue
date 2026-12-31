<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:10
 @ Description: Où en est un contenu ou une traduction : même mot, même icône et même couleur dans tout l'admin.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 19:36 (lot F)
-->
<script setup lang="ts">
import { BadgeTone } from '../enums/BadgeTone';
import { WorkStatus } from '../enums/WorkStatus';
import type { IconName } from '../tokens/icons.generated';

defineProps<{ status: WorkStatus }>();
const texts = useAdminTexts();

const FACES: Record<WorkStatus, { tone: BadgeTone; icon: IconName }> = {
  [WorkStatus.Missing]: { tone: BadgeTone.Danger, icon: 'circle-x' },
  [WorkStatus.Draft]: { tone: BadgeTone.Neutral, icon: 'pencil' },
  [WorkStatus.Review]: { tone: BadgeTone.Info, icon: 'clock' },
  [WorkStatus.Valid]: { tone: BadgeTone.Success, icon: 'check' },
  [WorkStatus.Published]: { tone: BadgeTone.Success, icon: 'circle-check' },
  [WorkStatus.Changed]: { tone: BadgeTone.Info, icon: 'pencil' },
  [WorkStatus.Archived]: { tone: BadgeTone.Neutral, icon: 'eye-off' },
  [WorkStatus.Stale]: { tone: BadgeTone.Warning, icon: 'triangle-alert' },
};
</script>

<template>
  <LaBadge :label="texts.status[status]" :tone="FACES[status].tone" :icon="FACES[status].icon" />
</template>
