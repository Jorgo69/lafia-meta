<!--
 @ Author: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Create Time: Jeudi 31 Décembre 2026 17:00
 @ Description: Écran d'essai de la navigation : le vrai cadre, avec de faux contenus. Absent comme le catalogue quand il est coupé.
 @ Modified by: Ibra Le Jorgo
 @ Email: ibralejorgo@gmail.com
 @ Modified time: Jeudi 31 Décembre 2026 18:20 (écrans, lot C)
-->
<script setup lang="ts">
import { ButtonVariant } from '../../enums/ButtonVariant';
import { IllustrationName } from '../../enums/IllustrationName';
import { Tint } from '../../enums/Tint';

if (!useRuntimeConfig().public.designSystem) {
  throw createError({ statusCode: 404 });
}

const LANGUAGES = [{ value: 'fr', label: 'Français' }, { value: 'fon', label: 'Fɔngbè' }] as const;
// Numéros relevés dans la presse (liste ARCEP, juin 2026), à confirmer avant le lancement
const NUMBERS = [{ number: '118', label: 'Pompiers' }, { number: '117', label: 'Police' }, { number: '112', label: 'SAMU' }] as const;
const TOPICS = [
  { title: 'Police et justice', illustration: IllustrationName.Police, tint: Tint.Indigo }, { title: 'Maison et terrain', illustration: IllustrationName.Home, tint: Tint.Yellow }, { title: 'Travail', illustration: IllustrationName.Work, tint: Tint.Green },
  { title: 'Famille', illustration: IllustrationName.Family, tint: Tint.Red }, { title: 'Arnaques', illustration: IllustrationName.Scam, tint: Tint.Violet }, { title: 'Santé', illustration: IllustrationName.Health, tint: Tint.Green },
] as const;
const GUIDES = [{ title: 'La police m\'arrête sur la route', hint: 'Contrôle, amende, abus' }, { title: 'On m\'emmène au commissariat', hint: 'Garde à vue' }, { title: 'Un agent me demande de l\'argent', hint: 'Refuser, signaler' }, { title: 'Je veux porter plainte', hint: 'Où aller, quoi apporter' }] as const;
const STEPS = [{ title: 'Arrête-toi et reste calme', text: 'Garde tes mains visibles.' }, { title: 'Demande la raison du contrôle', text: 'Poliment. Note le lieu et l\'heure.' }, { title: 'Ne paie rien sans reçu', text: 'Demande un reçu officiel.' }] as const;

const route = useRoute();
const page = computed(() => [route.params.page].flat().filter(Boolean).join('/'));
const TITLES: Record<string, string> = { '': 'Accueil', citoyen: '229 Citoyen', 'citoyen/route': 'La police m\'arrête sur la route', ussd: 'Codes USSD', plus: 'Plus' };
if (!(page.value in TITLES)) throw createError({ statusCode: 404 });
useHead({ title: () => `${TITLES[page.value]}, écran d'essai`, meta: [{ name: 'robots', content: 'noindex' }] });

const language = useState<'fr' | 'fon'>('essai-langue', () => 'fr');
const query = ref('');
const { success } = useToast();
</script>

<template>
  <LaPage>
    <template #header>
      <LaHeader v-if="page === ''" name="Lafia" title="Qu'est-ce qui t'arrive ?" :illustration="IllustrationName.Hello">
        <template #actions><LaLanguageButton v-model="language" :languages="LANGUAGES" /></template>
        <LaSearch v-model="query" label="Qu'est-ce qui t'arrive ?" placeholder="Loyer, police, salaire" voice />
      </LaHeader>
      <LaHeader v-else-if="page === 'citoyen/route'" back="/essai/citoyen" title="La police m'arrête sur la route" :illustration="IllustrationName.Police">
        <template #actions><LaIconButton icon="share-2" label="Partager" :variant="ButtonVariant.Brand" @click="success('Lien copié.')" /></template>
      </LaHeader>
      <LaHeader v-else-if="page === 'citoyen'" name="229 Citoyen" title="Police et justice" :illustration="IllustrationName.Police" />
      <LaHeader v-else :title="TITLES[page] ?? ''" />
    </template>
    <template v-if="page === ''" #aside><LaEmergencyPanel :numbers="NUMBERS" /></template>

    <section v-if="page === ''" class="flex flex-col gap-inner">
      <h2 class="text-section font-bold">Tes droits, par situation</h2>
      <div class="grid grid-cols-2 gap-item desktop:grid-cols-3"><LaTopicCard v-for="topic in TOPICS" :key="topic.title" v-bind="topic" to="/essai/citoyen" /></div>
    </section>
    <LaList v-else-if="page === 'citoyen'" label="Fiches"><LaRow v-for="guide in GUIDES" :key="guide.title" v-bind="guide" icon="shield" to="/essai/citoyen/route" /></LaList>
    <article v-else-if="page === 'citoyen/route'" class="flex max-w-text flex-col gap-group">
      <LaSteps :steps="STEPS" />
      <LaNote kind="law"><p>Texte d'exemple, sans valeur juridique.</p></LaNote>
    </article>
    <LaList v-else-if="page === 'ussd'" label="Codes"><LaRow title="Solde du compte" hint="Exemple"><span class="font-bold">*000#</span></LaRow></LaList>
    <template v-else>
      <LaThemeSwitcher />
      <LaList label="Autres pages"><LaRow title="Pharmacies de garde" icon="pill" :tint="Tint.Green" to="/essai/plus" /><LaRow title="Revoir le catalogue" icon="settings" to="/design-system" /></LaList>
    </template>
  </LaPage>
</template>
