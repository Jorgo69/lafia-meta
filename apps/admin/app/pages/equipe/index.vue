<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Personnes de l'équipe et rôles.
-->
<script setup lang="ts">
import type { DataColumn } from '@lafia/ui/app/utils/data-column';
import type { Team, TeamUser } from '#shared/types/admin';

definePageMeta({ allow: 'team' });
const ui = useUiTexts();
const { data, waiting, failure, retry } = useResource<Team>('team');
const COLUMNS: DataColumn<TeamUser>[] = [
  { key: 'name', label: SCREEN.team.name, value: (row) => row.name },
  { key: 'role', label: SCREEN.team.role, value: (row) => row.role.label },
  { key: 'seen', label: SCREEN.team.seen, value: (row) => (row.lastLoginAt ? formatDay(row.lastLoginAt.slice(0, 10), ui.value.dateLocale) : SCREEN.team.never) },
  { key: 'active', label: SCREEN.team.access, value: (row) => (row.active ? SCREEN.team.open : SCREEN.team.closed) },
];
/** Droits d'un rôle, en toutes lettres. */
const allowed = (permissions: readonly string[]): string => (data.value?.permissions ?? []).filter((one) => permissions.includes(one.value)).map((one) => one.label).join(', ');
</script>

<template>
  <AdminPage :title="SCREEN.team.title" :name="SCREEN.menu.more" back="/plus" :waiting="waiting" :failure="failure" :retry="retry">
    <template v-if="data">
      <LaTable :caption="SCREEN.team.title" :columns="COLUMNS" :rows="data.users" :row-key="(row) => row.id" :row-to="(row) => `/equipe/personnes/${row.id}`">
        <template #cell-active="{ row }"><LaBadge :label="row.active ? SCREEN.team.open : SCREEN.team.closed" :tone="row.active ? 'success' : 'neutral'" /></template>
      </LaTable>
      <div><LaButton icon="plus" :to="`/equipe/personnes/${NEW_ENTRY}`">{{ SCREEN.team.add }}</LaButton></div>
      <section class="flex flex-col gap-inner">
        <h2 class="text-section font-bold">{{ SCREEN.team.roles }}</h2>
        <LaList :label="SCREEN.team.roles"><LaRow v-for="role in data.roles" :key="role.id" :title="role.label" :hint="allowed(role.permissions)" icon="lock" :to="`/equipe/roles/${role.id}`" /></LaList>
        <div><LaButton icon="plus" variant="secondary" :to="`/equipe/roles/${NEW_ENTRY}`">{{ SCREEN.team.addRole }}</LaButton></div>
      </section>
    </template>
  </AdminPage>
</template>
