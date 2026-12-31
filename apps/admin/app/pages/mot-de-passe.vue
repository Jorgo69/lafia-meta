<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Changer son propre mot de passe.
-->
<script setup lang="ts">
import { InputKind } from '@lafia/ui/app/enums/InputKind';

const { success } = useToast();
const current = ref('');
const next = ref('');
const message = ref('');
const errors = ref<Readonly<Record<string, string>>>({});

async function save(): Promise<void> {
  errors.value = {};
  try {
    await callApi('session/password', { method: 'PUT', body: { current: current.value, next: next.value } });
  } catch (error) {
    message.value = (error as ApiRefusal).message;
    errors.value = (error as ApiRefusal).errors;
    throw error;
  }
  success(SCREEN.password.done);
  await navigateTo('/plus');
}
</script>

<template>
  <AdminPage :title="SCREEN.password.title" :name="SCREEN.menu.more" back="/plus">
    <div class="max-w-text">
      <LaForm :submit-label="SCREEN.password.action" :done-label="SCREEN.password.done" :fail-text="message" :action="save">
        <LaField :label="SCREEN.password.current" :error="errors.current"><LaInput v-model="current" :kind="InputKind.Password" autocomplete="current-password" /></LaField>
        <LaField :label="SCREEN.password.next" :help="SCREEN.password.help" :error="errors.next"><LaInput v-model="next" :kind="InputKind.Password" autocomplete="new-password" /></LaField>
      </LaForm>
    </div>
  </AdminPage>
</template>
