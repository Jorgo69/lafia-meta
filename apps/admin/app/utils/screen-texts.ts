/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Tous les textes des écrans de l'admin, à un seul endroit. Ceux des composants sont dans useAdminTexts.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

export const SCREEN = {
  name: 'Admin Lafia',
  menu: { home: 'Accueil', contents: 'Contenus', translations: 'Traduire', laws: 'Lois', more: 'Plus' },
  api: {
    fields: 'Regarde les champs marqués.',
    forbidden: 'Ton rôle ne le permet pas.',
    missing: 'Cet élément n\'existe plus. Reviens à la liste.',
    tooMany: 'Trop d\'essais. Attends une minute, puis réessaie.',
    offline: 'Pas de réponse. Vérifie ta connexion.',
    broken: 'Un souci de notre côté. Rien n\'a été enregistré.',
  },
  login: { title: 'Entrer dans l\'admin', email: 'Adresse email', password: 'Mot de passe', action: 'Entrer', done: 'Bienvenue', lost: 'Mot de passe oublié ? Demande à la personne qui gère l\'équipe : elle t\'en donne un nouveau.' },
  home: {
    title: 'Bonjour {name}', nothing: 'Rien n\'attend. Tout est à jour.', drafts: 'Pas encore publié', of: '{count} sur {total}',
    unconfirmed: 'À confirmer', unconfirmedHint: 'Le site le dit aux visiteurs tant que ce n\'est pas fait.',
    proposals: 'Propositions des visiteurs', proposalsHint: 'Traductions et erreurs signalées',
    laws: 'Nouvelles lois repérées', lawsHint: 'Garde celles qui changent la vie des gens',
  },
  entries: {
    name: 'Nom', status: 'État', checked: 'Confirmation', unnamed: 'Sans nom', search: 'Chercher', add: 'Ajouter',
    filters: { confirmer: 'À confirmer', attente: 'Pas encore publié', publie: 'Publié', retire: 'Retiré du site' },
  },
  order: { open: 'Changer l\'ordre', save: 'Garder cet ordre', saved: 'Ordre gardé', cancel: 'Laisser comme avant' },
  fields: { none: 'Aucun', phone: 'Numéro', line: 'Ligne' },
  editor: {
    create: 'Nouvel élément', preview: 'Aperçu', seeOnSite: 'Voir sur le site', history: 'Historique', system: 'contenu de départ', restore: 'Reprendre',
    readOnly: 'Ton rôle permet de lire, pas de modifier.', cannotPublish: 'Ton rôle ne permet pas de publier.', archived: 'Remets-le d\'abord sur le site.',
    leaveTitle: 'Partir sans enregistrer ?', leaveText: 'Ce que tu viens d\'écrire sera perdu.', leave: 'Partir', left: 'C\'est parti',
  },
  actions: { created: 'Créé', published: 'Publié', archived: 'Retiré du site', unarchived: 'Remis sur le site', confirmed: 'Confirmé', unconfirmed: 'Confirmation retirée' },
  confirm: {
    title: 'Confirmation', waiting: 'À confirmer', done: 'Confirmé le {date}', action: 'Confirmer', undo: 'Retirer la confirmation', saved: 'C\'est noté',
    help: 'Confirme quand tu as vérifié toi-même. Le site n\'affichera plus « à confirmer ». Un changement publié plus tard demandera une nouvelle confirmation.',
    many: 'Confirmés : {count}.', manyUndone: 'Confirmations retirées : {count}.', forbidden: 'Ton rôle ne permet pas de confirmer.', publishFirst: 'Publie d\'abord les changements.',
  },
  danger: {
    back: 'Remettre sur le site', backDone: 'C\'est remis',
    drop: { action: 'Jeter les changements', title: 'Jeter les changements ?', text: 'L\'éditeur revient à ce que le site montre aujourd\'hui.', done: 'C\'est jeté' },
    archive: { action: 'Retirer du site', title: 'Retirer du site ?', text: 'Les visiteurs ne le verront plus. Il reste ici, tu pourras le remettre.', done: 'C\'est retiré' },
    remove: { action: 'Supprimer', title: 'Supprimer ce brouillon ?', text: 'Il n\'a jamais été publié. Il disparaît pour de bon.', done: 'C\'est supprimé' },
  },
  translations: {
    validated: 'Validés', noLanguage: 'Aucune langue à traduire', noLanguageHint: 'Ajoute une langue dans Contenus, Langues.', help: 'Écris, c\'est enregistré tout seul. Elle sort sur le site quand tu la valides, ou tout de suite avec « Montrer sans relecture ».', showNow: 'Montrer sans relecture', shownNow: 'Sur le site', visible: 'Visible sur le site',
    search: 'Chercher un texte', where: 'Où', everything: 'Partout', none: 'Aucun texte ici', states: { missing: 'Manquant', stale: 'À revoir', draft: 'Brouillon', valid: 'Validé' },
  },
  proposals: {
    title: 'Propositions', help: 'Écrites par les visiteurs, sans compte. Une traduction acceptée remplace celle du site.', none: 'Rien n\'attend', noneHint: 'Les nouvelles propositions arrivent ici.',
    states: { new: 'À décider', shown: 'Déjà sur le site', accepted: 'Acceptées', refused: 'Refusées' }, translation: 'Traduction en {language}', agreed: 'Pour : {count}', against: 'Contre : {count}', on: 'Page {page}',
    reasons: { wrongNumber: 'Numéro ou code faux', closed: 'Lieu fermé ou disparu', mistake: 'Information fausse', translation: 'Mauvaise traduction', other: 'Autre chose' },
    original: 'Texte d\'origine', version: 'Traduction, à corriger si besoin', accept: 'Accepter', accepted: 'Acceptée', refuse: 'Refuser', refused: 'Refusée', fixed: 'C\'est corrigé', open: 'Ouvrir la fiche', noNote: 'Sans explication.',
  },
  laws: {
    help: 'Chaque matin, Lafia lit la liste officielle du gouvernement. Rien ne sort sur le site sans toi.', none: 'Aucun texte ici', noneHint: 'Les nouveaux textes arrivent tout seuls.',
    found: 'Repéré le {date}', read: 'Lire le texte officiel', keep: 'Garder', kept: 'Gardé', ignore: 'Laisser', ignored: 'Laissé', states: { new: 'À décider', kept: 'Gardés', ignored: 'Laissés' },
  },
  more: {
    colors: 'Couleurs', colorsHint: 'Clair, sombre, plein soleil', texts: 'Boutons et messages', textsHint: 'Toutes les phrases du site', languages: 'Langues', languagesHint: 'En ajouter, en cacher',
    display: 'Affichage', who: 'Tu es {name}, rôle {role}.', logout: 'Sortir', bye: 'À bientôt',
  },
  password: { title: 'Mon mot de passe', current: 'Mot de passe actuel', next: 'Nouveau mot de passe', help: 'Au moins 12 caractères. Une phrase marche très bien.', action: 'Changer', done: 'Mot de passe changé.' },
  team: {
    title: 'Équipe', hint: 'Qui entre ici, et pour quoi faire', name: 'Nom', role: 'Rôle', seen: 'Dernière visite', never: 'Jamais venu', access: 'Accès', open: 'Ouvert', closed: 'Fermé',
    add: 'Ajouter une personne', save: 'Enregistrer', saved: 'C\'est enregistré.', active: 'Peut entrer', activeHint: 'Fermé, son travail reste, mais la porte se ferme tout de suite.',
    firstPassword: 'Au moins 12 caractères. Donne-le de vive voix : la personne pourra le changer.', newPassword: 'Vide : le mot de passe ne change pas.',
    roles: 'Rôles', addRole: 'Ajouter un rôle', roleName: 'Nom du rôle', allows: 'Ce qu\'il permet', removeRole: 'Supprimer ce rôle', removeRoleTitle: 'Supprimer ce rôle ?', removeRoleText: 'Possible seulement si personne ne l\'a.', roleRemoved: 'Rôle supprimé.',
  },
  texts: { search: 'Chercher une phrase', changedOnly: 'Seulement celles changées', none: 'Aucune phrase trouvée' },
  theme: {
    add: 'Changer une couleur', none: 'Couleurs d\'origine', noneHint: 'Choisis une couleur au-dessus pour la changer.', reset: 'Remettre d\'origine', pick: 'Nuancier',
    modes: { light: 'Clair', dark: 'Sombre', sun: 'Plein soleil' }, unreadable: '{mode} : « {one} » ne se lit pas avec « {other} »', ratio: 'Contraste {ratio}. Éclaircis l\'une ou fonce l\'autre.', blocked: 'Des couleurs ne se lisent pas : corrige-les d\'abord.',
    preview: 'Aperçu', sample: 'Un texte normal', sampleHint: 'Un texte d\'aide', sampleAction: 'Bouton principal', sampleOther: 'Autre bouton', sampleDone: 'C\'est fait',
  },
  illustrations: { hello: 'Bonjour', police: 'Police', home: 'Maison', work: 'Travail', family: 'Famille', scam: 'Arnaque', health: 'Santé', empty: 'Panier vide', cut: 'Fil coupé', lost: 'Panneau de chemin' },
  tints: { indigo: 'Indigo', yellow: 'Jaune', green: 'Vert', red: 'Rouge', violet: 'Violet' },
} as const;
