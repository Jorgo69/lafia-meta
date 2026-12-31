<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 13:10
 @ Description: Catalogue : champs dans tous leurs états, puis un vrai formulaire à essayer.
-->
<script setup lang="ts">
import { InputKind } from '../../enums/InputKind';

const STATES = [
  { name: 'Repos', props: {}, value: '' },
  { name: 'Survol', props: { 'data-force': 'hover' }, value: '' },
  { name: 'Focus', props: { 'data-force': 'focus' }, value: 'Awa' },
  { name: 'Rempli', props: {}, value: 'Awa Dossou' },
  { name: 'Désactivé', props: { disabled: true }, value: 'Awa Dossou' },
] as const;
const COMMUNES = ['Abomey', 'Abomey-Calavi', 'Allada', 'Bohicon', 'Cotonou', 'Djougou', 'Kandi', 'Lokossa', 'Malanville', 'Natitingou', 'Ouidah', 'Parakou', 'Porto-Novo', 'Savalou', 'Sèmè-Podji']
  .map((label) => ({ value: label, label }));
const PLACES = [{ value: 'street', label: 'Dans la rue', icon: 'car' }, { value: 'home', label: 'À la maison', icon: 'house' }, { value: 'work', label: 'Au travail', icon: 'briefcase' }] as const;

const filled = ref('Awa');
const secret = ref('motdepasse');
const code = ref('');
const wrong = ref('awa@');

const name = ref('');
const phone = ref('');
const email = ref('');
const commune = ref<string | null>(null);
const place = ref<string | null>(null);
const story = ref('');
const sent = ref('');

/** Envoi de démonstration : montre ce que l'API recevrait. */
async function send(): Promise<void> {
  await new Promise((resolve) => { setTimeout(resolve, 900); });
  sent.value = JSON.stringify({ name: name.value, phone: phone.value, commune: commune.value, place: place.value });
}
</script>

<template>
  <DsSection id="champs" title="Champs" hint="Le libellé reste toujours visible. La place du message est réservée : une erreur n'arrive jamais en poussant le bouton sous le doigt.">
    <ul class="grid gap-x-inner gap-y-stack tablet:grid-cols-2 desktop:grid-cols-5">
      <li v-for="state in STATES" :key="state.name"><LaField :label="state.name" bare><LaInput v-bind="state.props" :model-value="state.value" placeholder="Ton nom" /></LaField></li>
    </ul>
    <div class="grid gap-x-group gap-y-stack tablet:grid-cols-2 desktop:grid-cols-3">
      <LaField label="Avec une aide" help="Comme sur ta carte d'identité."><LaInput v-model="filled" icon="users" clearable /></LaField>
      <LaField label="En erreur" error="Il manque quelque chose. Exemple : nom@gmail.com"><LaInput v-model="wrong" :kind="InputKind.Email" /></LaField>
      <LaField label="Chiffres seulement" help="Essaie d'écrire une lettre."><LaInput v-model="code" :kind="InputKind.Digits" /></LaField>
      <LaField label="Mot de passe" help="Pour l'admin."><LaInput v-model="secret" :kind="InputKind.Password" /></LaField>
      <LaField label="Liste désactivée"><LaSelect :options="COMMUNES" disabled /></LaField>
      <LaField label="Téléphone désactivé"><LaPhoneField model-value="+2290197123456" disabled /></LaField>
    </div>
    <div class="max-w-text" data-demo="form">
      <h3 class="mb-tight text-section font-bold">Essaie : un formulaire entier</h3>
      <p class="mb-stack text-support text-muted">Envoie-le vide, puis écris un ancien numéro à 8 chiffres.</p>
      <LaForm submit-label="Envoyer" done-label="Envoyé" icon="send" :action="send">
        <LaField label="Ton nom"><LaInput v-model="name" autocomplete="name" /></LaField>
        <LaField label="Ton téléphone" help="10 chiffres, en commençant par 01."><LaPhoneField v-model="phone" /></LaField>
        <LaField label="Ton e-mail" optional><LaInput v-model="email" :kind="InputKind.Email" autocomplete="email" /></LaField>
        <LaField label="Ta commune"><LaSelect v-model="commune" :options="COMMUNES" placeholder="Choisis ta commune" /></LaField>
        <LaField label="Où ça s'est passé ?" group><LaChoices v-model="place" :options="PLACES" cards /></LaField>
        <LaField label="Raconte" optional help="Avec tes mots."><LaTextarea v-model="story" :maxlength="500" /></LaField>
      </LaForm>
      <p v-if="sent" class="mt-item text-support text-muted wrap-anywhere">Reçu : <output data-received>{{ sent }}</output></p>
    </div>
  </DsSection>
</template>
