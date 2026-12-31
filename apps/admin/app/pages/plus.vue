<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Équipe, affichage, mot de passe, sortie.
-->
<script setup lang="ts">
const { user, can, logout } = useSession();
</script>

<template>
  <AdminPage :title="SCREEN.menu.more" :name="SCREEN.name">
    <LaList :label="SCREEN.menu.more">
      <LaRow v-if="can('team')" :title="SCREEN.team.title" :hint="SCREEN.team.hint" icon="users" to="/equipe" />
      <LaRow v-if="can('settings')" :title="SCREEN.more.colors" :hint="SCREEN.more.colorsHint" icon="sun-moon" tint="yellow" to="/contenus/theme" />
      <LaRow v-if="can('settings')" :title="SCREEN.more.texts" :hint="SCREEN.more.textsHint" icon="file-text" tint="green" to="/contenus/texts" />
      <LaRow v-if="can('settings')" :title="SCREEN.more.languages" :hint="SCREEN.more.languagesHint" icon="languages" tint="violet" to="/contenus/language" />
      <LaRow :title="SCREEN.password.title" icon="lock" tint="red" to="/mot-de-passe" />
    </LaList>
    <section class="flex max-w-text flex-col gap-inner">
      <h2 class="text-section font-bold">{{ SCREEN.more.display }}</h2>
      <LaThemeSwitcher />
    </section>
    <section class="flex max-w-text flex-col gap-inner">
      <p>{{ fillText(SCREEN.more.who, { name: user?.name ?? '', role: user?.role.label ?? '' }) }}</p>
      <LaActionButton :label="SCREEN.more.logout" :done-label="SCREEN.more.bye" variant="secondary" :action="logout" />
    </section>
  </AdminPage>
</template>
