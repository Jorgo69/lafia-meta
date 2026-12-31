<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Entrer dans l'admin.
-->
<script setup lang="ts">
import { IllustrationName } from '@lafia/ui/app/enums/IllustrationName';
import { InputKind } from '@lafia/ui/app/enums/InputKind';

definePageMeta({ layout: false });
useHead({ title: SCREEN.login.title });
const { login } = useSession();
const route = useRoute();
const email = ref('');
const password = ref('');
const message = ref('');

/** Entre, puis revient là où la session s'était arrêtée. */
async function enter(): Promise<void> {
  try {
    await login(email.value, password.value);
  } catch (error) {
    message.value = (error as ApiRefusal).message;
    throw error;
  }
  const next = String(route.query.suite ?? '/');
  // Seulement une page d'ici : un lien piégé ne doit pas emmener ailleurs juste après le mot de passe
  await navigateTo(/^\/(?![/\\])/.test(next) ? next : '/', { replace: true });
}
</script>

<template>
  <main class="mx-auto flex min-h-dvh max-w-message flex-col justify-center gap-stack px-gutter py-part">
    <LaIllustration :name="IllustrationName.Hello" class="mx-auto size-picture" />
    <h1 class="text-center text-title font-bold">{{ SCREEN.login.title }}</h1>
    <LaForm :submit-label="SCREEN.login.action" :done-label="SCREEN.login.done" :fail-text="message" :action="enter">
      <LaField :label="SCREEN.login.email"><LaInput v-model="email" :kind="InputKind.Email" autocomplete="username" /></LaField>
      <LaField :label="SCREEN.login.password"><LaInput v-model="password" :kind="InputKind.Password" autocomplete="current-password" /></LaField>
    </LaForm>
    <p class="text-support text-muted">{{ SCREEN.login.lost }}</p>
  </main>
</template>
