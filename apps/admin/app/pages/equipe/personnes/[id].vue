<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Une personne : nom, adresse, rôle, accès, mot de passe.
-->
<script setup lang="ts">
import { InputKind } from '@lafia/ui/app/enums/InputKind';
import type { Team } from '#shared/types/admin';

definePageMeta({ allow: 'team' });
const id = String(useRoute().params.id);
const isNew = id === NEW_ENTRY;
const { success } = useToast();
const { data, waiting, failure, retry } = useResource<Team>('team');
const form = reactive({ name: '', email: '', roleId: '', active: true, password: '' });
const message = ref('');
const errors = ref<Readonly<Record<string, string>>>({});
const roles = computed(() => (data.value?.roles ?? []).map((role) => ({ value: role.id, label: role.label })));

watch(data, (team) => {
  if (!team || isNew) return;
  const user = team.users.find((one) => one.id === id);
  if (!user) throw createError({ statusCode: 404, fatal: true });
  Object.assign(form, { name: user.name, email: user.email, roleId: user.role.id, active: user.active });
}, { immediate: true });

async function save(): Promise<void> {
  errors.value = {};
  try {
    // Mot de passe laissé vide : il ne change pas
    await callApi(isNew ? 'team/users' : `team/users/${id}`, { method: isNew ? 'POST' : 'PUT', body: { ...form, password: form.password || null } });
  } catch (error) {
    message.value = (error as ApiRefusal).message;
    errors.value = (error as ApiRefusal).errors;
    throw error;
  }
  success(SCREEN.team.saved);
  await navigateTo('/equipe');
}
</script>

<template>
  <AdminPage :title="isNew ? SCREEN.team.add : form.name" :name="SCREEN.team.title" back="/equipe" :waiting="waiting" :failure="failure" :retry="retry">
    <div class="max-w-text">
      <LaForm :submit-label="SCREEN.team.save" :done-label="SCREEN.team.saved" :fail-text="message" :action="save">
        <LaField :label="SCREEN.team.name" :error="errors.name"><LaInput v-model="form.name" /></LaField>
        <LaField :label="SCREEN.login.email" :error="errors.email"><LaInput v-model="form.email" :kind="InputKind.Email" /></LaField>
        <LaField :label="SCREEN.team.role" :error="errors.roleId"><LaSelect v-model="form.roleId" :options="roles" /></LaField>
        <LaField :label="SCREEN.login.password" :help="isNew ? SCREEN.team.firstPassword : SCREEN.team.newPassword" :optional="!isNew" :error="errors.password"><LaInput v-model="form.password" :kind="InputKind.Password" autocomplete="new-password" /></LaField>
        <LaSwitch v-model="form.active" :label="SCREEN.team.active" :hint="SCREEN.team.activeHint" />
      </LaForm>
    </div>
  </AdminPage>
</template>
