/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Forme de ce que l'API donne à l'admin. Le contrat en est tiré : Laravel est contrôlé dessus.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

/** Droits qu'un rôle peut donner. */
export type Permission = 'edit' | 'publish' | 'confirm' | 'translate' | 'laws' | 'settings' | 'team';

export interface Role {
  id: string;
  label: string;
  permissions: Permission[];
}

export interface TeamUser {
  id: string;
  name: string;
  email: string;
  active: boolean;
  /** Dernière connexion ; vide : jamais. */
  lastLoginAt: string;
  role: Role;
}

export interface Team {
  users: TeamUser[];
  roles: Role[];
  permissions: { value: Permission; label: string }[];
}

export type FieldKind = 'text' | 'longText' | 'choice' | 'icon' | 'illustration' | 'tint' | 'color' | 'path' | 'url' | 'phone' | 'phones' | 'dial' | 'boolean' | 'reference' | 'references' | 'rows' | 'lines' | 'blocks' | 'map';

/** Un champ d'un contenu : l'admin en tire son formulaire. */
export interface ContentField {
  name: string;
  kind: FieldKind;
  label: string;
  help: string;
  required: boolean;
  translated: boolean;
  /** Nature des éléments à choisir, pour un lien. */
  of: string | null;
  /** Champs de chaque ligne. */
  fields: ContentField[];
}

/** Une nature de contenu. */
export interface ContentType {
  type: string;
  /** Rubrique de l'admin. */
  group: string;
  label: string;
  help: string;
  /** Un seul élément, jamais ajouté ni retiré. */
  single: boolean;
  /** Porte une date de confirmation. */
  confirmed: boolean;
  fields: ContentField[];
}

export interface Schema {
  types: ContentType[];
  blocks: Record<string, ContentField[]>;
  /** Boutons et messages d'origine, par nom. */
  texts: { site: Record<string, string>; components: Record<string, string> };
}

/** Valeurs d'un élément, par nom de champ. */
export type EntryData = Record<string, unknown>;

export type EntryStatus = 'draft' | 'published' | 'changed' | 'archived';

/** Un élément dans une liste. */
export interface EntryRow {
  id: string;
  type: string;
  slug: string;
  status: EntryStatus;
  checkedOn: string;
  updatedAt: string;
  /** Empreinte de ce qu'on voit, à renvoyer avec chaque action : l'API refuse si quelqu'un a changé l'élément entre-temps. */
  edition: string;
  data: EntryData;
}

export interface EntryRevision {
  id: string;
  action: 'created' | 'published' | 'archived' | 'unarchived' | 'confirmed' | 'unconfirmed';
  /** Qui ; vide : le système. */
  by: string;
  at: string;
  data: EntryData | null;
}

export interface Entry extends EntryRow {
  /** Ce que le site montre ; null : jamais publié. */
  published: EntryData | null;
  revisions: EntryRevision[];
}

export type TextStatus = 'missing' | 'draft' | 'valid' | 'stale';

export interface TextToTranslate {
  entryId: string;
  type: string;
  path: string;
  label: string;
  source: string;
  text: string;
  status: TextStatus;
  /** Le site montre une traduction de ce texte, relue ou non. */
  shown: boolean;
}

export interface Overview {
  unconfirmed: { type: string; label: string; count: number; total: number }[];
  waiting: { type: string; label: string; count: number }[];
  languages: { code: string; label: string; valid: number; total: number }[];
  /** Textes officiels qui attendent une décision. */
  laws: number;
  /** Propositions de visiteurs que cette personne peut décider. */
  proposals: number;
}

export interface LawAlert {
  id: string;
  reference: string;
  title: string;
  url: string;
  status: 'new' | 'kept' | 'ignored';
  foundAt: string;
}

/** Proposition d'un visiteur : une traduction, ou une erreur signalée. */
export interface Proposal {
  id: string;
  kind: 'translation' | 'correction';
  /** `shown` : déjà sur le site grâce aux confirmations. */
  status: 'new' | 'shown' | 'accepted' | 'refused';
  /** Traduction : langue et texte français. */
  language: string;
  source: string;
  text: string;
  /** Correction : page et souci. */
  page: string;
  reason: 'wrongNumber' | 'closed' | 'mistake' | 'translation' | 'other' | null;
  /** Contenu à corriger, quand la page en est un. */
  entry: { type: string; id: string } | null;
  confirmations: number;
  objections: number;
  createdAt: string;
}

/** Refus de l'API : un message, et les champs en cause (« blocks.0.title »). */
export interface Refusal {
  message: string;
  errors?: Record<string, string | string[]>;
}
