<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 19:36
 @ Description: Toutes les natures de contenu, rangées par rubrique.
-->
<script setup lang="ts">
const { types } = await useSchema();
const groups = computed(() => [...new Set(types.map((type) => type.group))].map((title) => ({ title, types: types.filter((type) => type.group === title) })));
</script>

<template>
  <AdminPage :title="SCREEN.menu.contents" :name="SCREEN.name">
    <section v-for="group in groups" :key="group.title" class="flex flex-col gap-inner">
      <h2 class="text-section font-bold">{{ group.title }}</h2>
      <LaList :label="group.title">
        <LaRow v-for="type in group.types" :key="type.type" :title="type.label" :hint="type.help || undefined" :icon="type.single ? 'settings' : 'list-ordered'" :to="`/contenus/${type.type}`" />
      </LaList>
    </section>
  </AdminPage>
</template>
