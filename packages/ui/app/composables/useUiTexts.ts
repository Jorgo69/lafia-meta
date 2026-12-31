/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Textes que les composants portent eux-mêmes. En français par défaut ; l'application les remplacera par les traductions venues de l'admin.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 17:00 (textes des champs, choix et recherche ; lot 4 : tailles nommées ; lot 5 : retours et fenêtres ; lot 6 : navigation)
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 20:10 (écrans, lot D)
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 21:00 (écrans, lot E)
 */

export interface UiTexts {
  loading: string;
  retry: string;
  actionFailed: string;
  newTab: string;
  listen: string;
  pause: string;
  resume: string;
  sosOpen: string;
  sosClose: string;
  emergencyNumbers: string;
  call: string;
  copyNumber: string;
  numberCopied: string;
  dialCode: string;
  copyCode: string;
  codeCopied: string;
  copyFailed: string;
  themeLabel: string;
  themeSystem: string;
  themeLight: string;
  themeDark: string;
  themeSun: string;
  optional: string;
  counter: string;
  required: string;
  chooseOne: string;
  emailInvalid: string;
  urlInvalid: string;
  digitsOnly: string;
  phoneInvalid: string;
  phoneCompleted: string;
  clear: string;
  showPassword: string;
  hidePassword: string;
  choose: string;
  close: string;
  search: string;
  speak: string;
  stopListening: string;
  listening: string;
  noResult: string;
  all: string;
  filter: string;
  activeFilters: string;
  clearFilters: string;
  openNow: string;
  closedNow: string;
  goThere: string;
  noteLaw: string;
  noteTip: string;
  noteWarning: string;
  noteDanger: string;
  toDo: string;
  toAvoid: string;
  source: string;
  checkedOn: string;
  notChecked: string;
  readOfficial: string;
  dateLocale: string;
  loadingSlow: string;
  offlineTitle: string;
  offlineText: string;
  onlineAgain: string;
  savedOn: string;
  notFoundTitle: string;
  notFoundText: string;
  busyTitle: string;
  busyText: string;
  serverTitle: string;
  serverText: string;
  retried: string;
  goHome: string;
  cancel: string;
  message: string;
  messages: string;
  skipToContent: string;
  mainMenu: string;
  back: string;
  language: string;
}

export const FRENCH_UI_TEXTS: UiTexts = {
  loading: 'Chargement',
  retry: 'Réessayer',
  actionFailed: 'Ça n\'a pas marché. Vérifie ta connexion.',
  newTab: 's\'ouvre dans un nouvel onglet',
  listen: 'Écouter',
  pause: 'Pause',
  resume: 'Reprendre',
  sosOpen: 'SOS, voir les numéros d\'urgence',
  sosClose: 'Fermer les numéros d\'urgence',
  emergencyNumbers: 'Numéros d\'urgence',
  call: 'Appeler',
  copyNumber: 'Copier le numéro',
  numberCopied: 'Numéro copié',
  dialCode: 'Composer',
  copyCode: 'Copier le code',
  codeCopied: 'Code copié',
  copyFailed: 'Copie impossible, compose le numéro',
  themeLabel: 'Affichage',
  themeSystem: 'Auto',
  themeLight: 'Clair',
  themeDark: 'Sombre',
  themeSun: 'Plein soleil',
  optional: 'facultatif',
  counter: '{current} sur {max}',
  required: 'Remplis ce champ.',
  chooseOne: 'Choisis une réponse.',
  emailInvalid: 'Il manque quelque chose. Exemple : nom@gmail.com',
  urlInvalid: 'L\'adresse commence par https://',
  digitsOnly: 'Seulement des chiffres.',
  phoneInvalid: 'Il faut 10 chiffres, en commençant par 01.',
  phoneCompleted: 'Ancien numéro : on a ajouté 01 devant.',
  clear: 'Effacer',
  showPassword: 'Voir le mot de passe',
  hidePassword: 'Cacher le mot de passe',
  choose: 'Choisir',
  close: 'Fermer',
  search: 'Rechercher',
  speak: 'Parler',
  stopListening: 'Arrêter l\'écoute',
  listening: 'Je t\'écoute…',
  noResult: 'Rien pour « {query} ». Essaie un autre mot.',
  all: 'Tous',
  filter: 'Filtrer',
  activeFilters: '{count} actifs',
  clearFilters: 'Tout effacer',
  openNow: 'Ouvert',
  closedNow: 'Fermé',
  goThere: 'Y aller',
  noteLaw: 'Ce que dit la loi',
  noteTip: 'Bon à savoir',
  noteWarning: 'Attention',
  noteDanger: 'Danger',
  toDo: 'À faire',
  toAvoid: 'À ne pas faire',
  source: 'Source',
  checkedOn: 'Vérifié le {date}',
  notChecked: 'Pas encore vérifié',
  readOfficial: 'Lire le texte officiel',
  // Écriture des dates ; le fon n'est pas connu des navigateurs, il gardera le français
  dateLocale: 'fr-BJ',
  loadingSlow: 'La connexion est lente. Patiente encore un peu.',
  offlineTitle: 'Pas d\'internet',
  offlineText: 'Tu peux lire ce qui est gardé sur ton téléphone. Appeler ne demande pas internet.',
  onlineAgain: 'Internet est revenu.',
  savedOn: 'Informations gardées le {date}.',
  notFoundTitle: 'On ne trouve pas cette page',
  notFoundText: 'Le lien est peut-être ancien ou mal copié.',
  busyTitle: 'Trop de monde en ce moment',
  busyText: 'Attends une minute, puis réessaie.',
  serverTitle: 'Un souci de notre côté',
  serverText: 'Ce n\'est pas ta faute. Réessaie dans un moment.',
  retried: 'C\'est bon',
  goHome: 'Retour à l\'accueil',
  cancel: 'Annuler',
  message: 'Message',
  // {hotkey} est rempli par la zone de messages : la touche qui y mène
  messages: 'Messages ({hotkey})',
  skipToContent: 'Aller au contenu',
  mainMenu: 'Menu principal',
  back: 'Retour',
  language: 'Langue',
};

/** Textes des composants, partagés et remplaçables par l'application. */
export function useUiTexts(): Ref<UiTexts> {
  return useState<UiTexts>('lafia-ui-texts', () => ({ ...FRENCH_UI_TEXTS }));
}
