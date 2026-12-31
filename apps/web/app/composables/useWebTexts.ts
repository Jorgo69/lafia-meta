/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:30
 * @ Description: Textes propres au site, hors contenu. Remplaçables par les traductions de l'admin, comme useUiTexts.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 18:20 (écrans, lot C)
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 20:10 (écrans, lot D)
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 21:00 (écrans, lot E)
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 19:36 (lot F)
 */

export const FRENCH_WEB_TEXTS = {
  sos: 'SOS',
  allNumbers: 'Tous les numéros',
  numbersUnconfirmed: 'Version d\'essai : numéros à confirmer.',
  notTranslated: 'Pas encore traduit en {language}. Tu lis le français.',
  searchTitle: 'Rechercher',
  searchPlaceholder: 'Un mot suffit',
  results: '{count} réponses',
  oneResult: '1 réponse',
  nothingFound: 'Rien pour « {query} »',
  nothingFoundText: 'Essaie un autre mot, ou regarde par situation.',
  commune: 'Ta commune',
  chooseCommune: 'Choisir ma commune',
  allStations: 'Voir les pompiers de toutes les communes',
  mtn: 'Depuis MTN',
  moov: 'Depuis Moov',
  celtiis: 'Depuis Celtiis',
  stationSearch: 'Chercher une commune',
  allLaws: 'Toutes les nouvelles lois',
  guideTrial: 'Fiche d\'essai : un juriste doit encore la vérifier.',
  guideComing: 'Cette fiche s\'écrit encore',
  guideComingText: 'On vérifie la loi avant de la publier. Si c\'est urgent, appelle.',
  whoToCall: 'Qui appeler',
  related: 'À lire aussi',
  share: 'Partager',
  linkCopied: 'Lien copié.',
  linkNotCopied: 'Le partage n\'a pas marché.',
  quickExit: 'Quitter vite cette page',
  // Page banale affichée à la place
  exitTo: 'https://www.google.com/search?q=meteo+cotonou',
  network: 'Ton réseau',
  ussdHint: 'Touche un code : il s\'écrit dans ton téléphone, tu n\'as plus qu\'à appeler.',
  codesUnconfirmed: 'Version d\'essai : codes à confirmer.',
  pharmacySearch: 'Chercher une pharmacie',
  pharmacyPlaceholder: 'Nom ou quartier',
  pharmacyMissing: 'Regarde le nom, ou choisis ta commune.',
  pharmacyCount: '{count} pharmacies',
  onePharmacy: '1 pharmacie',
  allCommunes: 'Toutes les communes',
  showMore: 'Voir plus',
  themes: 'Thèmes',
  tipsTrial: 'Conseils d\'essai, à relire.',
  settings: 'Réglages',
  themeHint: '« Plein soleil » se lit mieux dehors.',
  mine: 'Sur ce téléphone',
  keep: 'Garder',
  kept: 'Gardée',
  unkeep: 'Retirer',
  keptTitle: 'Fiches gardées',
  keptNone: 'Aucune fiche gardée',
  oneKept: '1 fiche',
  keptCount: '{count} fiches',
  keptPrivate: 'Cette liste reste dans ce téléphone. Qui l\'ouvre peut la voir.',
  keptHow: 'Ouvre une fiche et touche « Garder » : tu la retrouves ici.',
  seeGuides: 'Voir les fiches',
  forget: 'Effacer mes traces',
  forgetTitle: 'Effacer tes traces ?',
  forgetText: 'Tes fiches gardées, ta langue, ta commune, ton réseau et ton affichage seront oubliés sur ce téléphone.',
  forgetConfirm: 'Tout effacer',
  forgotten: 'C\'est effacé.',
  installTitle: 'Lafia sur ton téléphone',
  installText: 'Une icône sur ton écran, et tout s\'ouvre même sans internet.',
  install: 'Installer',
  installApple1: 'Touche le bouton Partager de ton navigateur',
  installApple2: 'Choisis « Sur l\'écran d\'accueil »',
  installApple3: 'Touche « Ajouter »',
  pageTrial: 'Page d\'essai, à compléter et à relire.',
};

export type WebTexts = typeof FRENCH_WEB_TEXTS;

/** Textes du site, partagés et remplaçables. */
export function useWebTexts(): Ref<WebTexts> {
  return useState<WebTexts>('lafia-web-texts', () => ({ ...FRENCH_WEB_TEXTS }));
}
