/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:30
 * @ Description: Forme du contenu reçu par le site. L'API Laravel devra la respecter ; ces types seront alors tirés de son contrat OpenAPI.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 17:55 (écrans, lot B)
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
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

import type { Block } from '@lafia/ui/app/utils/blocks';
import type { ChoiceOption } from '@lafia/ui/app/utils/choice-option';
import type { NavEntry } from '@lafia/ui/app/utils/nav-entry';
import type { IllustrationName } from '@lafia/ui/app/enums/IllustrationName';
import type { Tint } from '@lafia/ui/app/enums/Tint';
import type { IconName } from '@lafia/ui/app/tokens/icons.generated';

/** Information à confirmer par l'équipe ; l'admin pose la date, et la mention disparaît du site. */
export interface Checked {
  /** Jour de la confirmation (« 2026-12-31 ») ; vide : pas encore confirmée. */
  checkedOn: string;
}

/** D'où vient une information. */
export interface SourceInfo extends Checked {
  title: string;
  reference: string;
  to: string;
  linkText: string;
}

export interface EmergencyNumber extends Checked {
  number: string;
  label: string;
  /** Quand l'appeler, en peu de mots. */
  hint?: string;
  /** Nom français, à côté d'une traduction pas encore relue. */
  original?: string;
}

/** Centre de pompiers : chaque réseau a son numéro. */
export interface FireStation extends Checked {
  department: string;
  name: string;
  moov: string;
  mtn: string;
  celtiis: string;
}

/** Tout ce qu'il faut pour demander de l'aide. */
export interface Emergency {
  title: string;
  /** Danger immédiat : le panneau rouge, partout dans le site. */
  numbers: EmergencyNumber[];
  /** Les autres numéros, rangés par besoin. */
  groups: { title: string; numbers: EmergencyNumber[] }[];
  fireStations: { title: string; hint: string; source: string; stations: FireStation[] };
  /** Quoi dire au téléphone. */
  call: { title: string; steps: { title: string; text?: string }[]; original: { title: string; text?: string }[] };
  source: SourceInfo;
}

/** Langue proposée, même pas finie : le français comble les trous. */
export interface SiteLanguage {
  value: string;
  label: string;
  rightToLeft: boolean;
  /** Part des textes traduits, de 0 à 100. */
  progress: number;
  /** Tout est traduit et relu par l'équipe. */
  reviewed: boolean;
}

/** Ce que tous les écrans partagent, réglé dans l'admin. */
export interface Site {
  name: string;
  menu: NavEntry[];
  /** Les visiteurs peuvent proposer et corriger. */
  community: boolean;
  /** Langues visibles ; la première est celle de l'original. */
  languages: SiteLanguage[];
  /** Langue réellement servie : l'original tant que rien n'est traduit. */
  language: string;
  emergency: Emergency;
  /** Textes changés dans l'admin, par nom ; les autres gardent ceux du site. */
  texts: { site: Record<string, string>; components: Record<string, string> };
  /** Couleurs changées dans l'admin. */
  colors: ColorChange[];
}

/** Couleur du design system remplacée, dans ses trois modes. */
export interface ColorChange {
  name: string;
  light: string;
  dark: string;
  sun: string;
}

/** Rubrique de 229 Citoyen. */
export interface Topic {
  to: string;
  title: string;
  hint: string;
  illustration: IllustrationName;
  tint: Tint;
}

/** Fiche dans une liste. */
export interface GuideSummary {
  to: string;
  title: string;
  hint: string;
  icon: IconName;
}

export interface TopicContent extends Topic {
  guides: GuideSummary[];
}

export interface Law {
  /** Ce qu'elle règle, en mots simples. */
  title: string;
  /** Titre officiel abrégé et date (« Loi n° 2026-18 du 10 novembre 2026 »). */
  reference: string;
  /** Page du texte sur le site officiel. */
  to: string;
}

/** Accueil de 229 Citoyen. */
export interface CitizenContent {
  title: string;
  illustration: IllustrationName;
  topicsTitle: string;
  topics: Topic[];
  lawsTitle: string;
  lawsHint: string;
  laws: Law[];
}

export interface Guide {
  title: string;
  illustration: IllustrationName;
  topic: { to: string; title: string };
  /** Vide : la fiche s'écrit encore ; seuls les numéros utiles s'affichent. */
  blocks: Block[];
  /** Les mêmes blocs en français, si la traduction n'est pas encore relue ; sinon vide. */
  original: Block[];
  /** Qui appeler pour cette situation. */
  numbers: EmergencyNumber[];
  /** Relue par un juriste. */
  verified: boolean;
  /** Situation dangereuse à montrer : la page propose de partir vite. */
  sensitive: boolean;
  related: GuideSummary[];
}

export interface Service {
  to: string;
  title: string;
  hint: string;
  icon: IconName;
  tint: Tint;
}

export interface HomeContent {
  /** Titre de l'onglet et résumé pour les moteurs de recherche. */
  seo: { title: string; description: string };
  title: string;
  illustration: IllustrationName;
  searchPlaceholder: string;
  topicsTitle: string;
  topics: Topic[];
  servicesTitle: string;
  services: Service[];
}

export interface UssdCode extends Checked {
  /** Ce qu'on lit (« *126*code# »). */
  code: string;
  /** Ce qu'on compose, quand la personne doit finir elle-même (« *126* »). */
  dial?: string;
  label: string;
  hint: string;
}

/** Codes USSD, réseau par réseau. */
export interface UssdContent {
  title: string;
  illustration: IllustrationName;
  warning: { title: string; text: string };
  networks: { value: string; label: string; groups: { title: string; codes: UssdCode[] }[] }[];
  source: SourceInfo;
}

export interface Pharmacy {
  name: string;
  commune: string;
  /** Quartier ou repère ; vide si la liste ne le dit pas. */
  area: string;
  phones: string[];
  mapTo: string;
}

export interface PharmaciesContent {
  title: string;
  illustration: IllustrationName;
  notice: { title: string; text: string };
  pharmacies: Pharmacy[];
  source: SourceInfo;
}

export interface Tip {
  id: string;
  /** Un des thèmes de la page. */
  category: string;
  title: string;
  text: string;
  /** Page qui aide à aller plus loin. */
  to?: string;
  linkText?: string;
  /** Le conseil en français, si la traduction n'est pas encore relue. */
  original?: { title: string; text: string };
}

export interface TipsContent extends Checked {
  title: string;
  illustration: IllustrationName;
  categories: ChoiceOption[];
  tips: Tip[];
}

/** Page « Plus » : des liens rangés par groupe. */
export interface MoreContent {
  title: string;
  illustration: IllustrationName;
  groups: { title: string; links: Service[] }[];
}

/** Page d'information, écrite avec les mêmes blocs qu'une fiche. */
export interface PageContent extends Checked {
  title: string;
  illustration: IllustrationName;
  blocks: Block[];
  /** Les mêmes blocs en français, si la traduction n'est pas encore relue ; sinon vide. */
  original: Block[];
}

/** Ce que le téléphone garde pour lire sans internet. */
export interface OfflineContent {
  /** Change dès qu'un contenu change : le téléphone ne retélécharge que dans ce cas. */
  version: string;
  /** Jour de cette version (« 2026-12-31 »). */
  savedOn: string;
  /** Toutes les adresses de contenu (« guides/louer »). */
  paths: string[];
}

/** Page trouvable par la recherche ; `value` est son adresse. */
export type SearchEntry = ChoiceOption;
