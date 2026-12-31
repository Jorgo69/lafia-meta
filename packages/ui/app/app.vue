<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:30
 @ Description: Racine de toute application Lafia : la page, les messages et l'annonce des pages. Ils survivent au changement d'écran, sinon l'annonce serait perdue.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 18:20 (écrans, lot C)
-->
<template>
  <!-- N'apparaît que si l'écran suivant tarde -->
  <NuxtLoadingIndicator color="var(--la-accent)" />
  <NuxtLayout><NuxtPage /></NuxtLayout>
  <LaToaster />
  <!-- Lit le titre de la nouvelle page aux lecteurs d'écran -->
  <NuxtRouteAnnouncer />
</template>
