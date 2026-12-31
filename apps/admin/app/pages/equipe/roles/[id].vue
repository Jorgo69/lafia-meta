<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Un rôle : son nom et ce qu'il permet.
-->
<script setup lang="ts">
import type { Permission, Team } from '#shared/types/admin';

definePageMeta({ allow: 'team' });
const id = String(useRoute().params.id);
const isNew = id === NEW_ENTRY;
const { success } = useToast();
const { load } = useSession();
const { data, waiting, failure, retry } = useResource<Team>('team');
const label = ref('');
const permissions = ref<Permission[]>([]);
const message = ref('');
const errors = ref<Readonly<Record<string, string>>>({});
const removing = ref(false);

watch(data, (team) => {
  if (!team || isNew) return;
  const role = team.roles.find((one) => one.id === id);
  if (!role) throw createError({ statusCode: 404, fatal: true });
  label.value = role.label;
  permissions.value = [...role.permissions];
}, { immediate: true });

/** Donne ou retire un droit. */
function toggle(permission: Permission, given: boolean): void {
  permissions.value = given ? [...permissions.value, permission] : permissions.value.filter((one) => one !== permission);
}

/** Mène une action, garde le refus, puis revient à l'équipe. */
async function finish(action: () => Promise<unknown>, done: string): Promise<void> {
  errors.value = {};
  try {
    await action();
  } catch (error) {
    message.value = (error as ApiRefusal).message;
    errors.value = (error as ApiRefusal).errors;
    throw error;
  }
  // Mon propre rôle a pu changer : le menu doit suivre
  await load();
  success(done);
  await navigateTo('/equipe');
}
const save = () => finish(() => callApi(isNew ? 'team/roles' : `team/roles/${id}`, { method: isNew ? 'POST' : 'PUT', body: { label: label.value, permissions: permissions.value } }), SCREEN.team.saved);
const remove = () => finish(() => callApi(`team/roles/${id}`, { method: 'DELETE' }), SCREEN.team.roleRemoved);
</script>

<template>
  <AdminPage :title="isNew ? SCREEN.team.addRole : label" :name="SCREEN.team.roles" back="/equipe" :waiting="waiting" :failure="failure" :retry="retry">
    <div class="flex max-w-text flex-col gap-stack">
      <LaForm :submit-label="SCREEN.team.save" :done-label="SCREEN.team.saved" :fail-text="message" :action="save">
        <LaField :label="SCREEN.team.roleName" :error="errors.label"><LaInput v-model="label" /></LaField>
        <LaField :label="SCREEN.team.allows" group bare>
          <div class="flex flex-col"><LaCheckbox v-for="one in data?.permissions" :key="one.value" :label="one.label" :model-value="permissions.includes(one.value)" @update:model-value="toggle(one.value, $event)" /></div>
        </LaField>
      </LaForm>
      <LaButton v-if="!isNew" variant="delete" icon="trash-2" block @click="removing = true">{{ SCREEN.team.removeRole }}</LaButton>
    </div>
    <LaConfirm v-model:open="removing" :title="SCREEN.team.removeRoleTitle" :text="SCREEN.team.removeRoleText" :confirm-label="SCREEN.team.removeRole" :done-label="SCREEN.team.roleRemoved" :fail-text="message" :action="remove" />
  </AdminPage>
</template>
