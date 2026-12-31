/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Icônes de Lafia : nom Lucide et sens dans l'application. En ajouter une ici, puis `npm run generate:icons`. Seules celles-ci partent dans le navigateur (MetArt avait chargé 9 955 icônes d'un coup).
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 17:10 (chevron-down, eye-off ; lot 4 : tailles nommées ; lot 5 : retours et fenêtres ; lot 7 : admin)
 */

export const ICON_GROUPS = [
  { title: 'Navigation', icons: { house: 'Accueil', scale: '229 Citoyen', hash: 'Codes USSD', menu: 'Plus', 'arrow-left': 'Retour', 'arrow-right': 'Suivant', 'chevron-right': 'Ouvrir', 'chevron-down': 'Dérouler', x: 'Fermer', search: 'Rechercher' } },
  { title: 'Actions', icons: { phone: 'Appeler', mic: 'Parler', 'volume-2': 'Écouter', pause: 'Pause', play: 'Reprendre', 'share-2': 'Partager', send: 'Envoyer', download: 'Installer', copy: 'Copier', flag: 'Signaler', 'map-pin': 'Autour de moi', 'sliders-horizontal': 'Filtrer', printer: 'Imprimer', bookmark: 'Garder', 'bookmark-check': 'Gardée', 'undo-2': 'Annuler', 'external-link': 'Autre site' } },
  { title: 'Situations', icons: { siren: 'Urgence', shield: 'Police', 'file-text': 'Plainte', 'house-heart': 'Violences', baby: 'Enfant', 'user-search': 'Disparu', car: 'Accident', 'key-round': 'Location', map: 'Terrain', wallet: 'Salaire', briefcase: 'Travail', 'message-square-warning': 'Arnaque', 'shopping-bag': 'Achat', 'scroll-text': 'Héritage', landmark: 'Loi', pill: 'Pharmacie', hospital: 'Hôpital', droplets: 'Sang' } },
  { title: 'États', icons: { check: 'Fait', 'circle-check': 'Vérifié', clock: 'À venir', 'triangle-alert': 'Attention', 'circle-x': 'Erreur', info: 'À savoir', lightbulb: 'Bon à savoir', 'search-x': 'Introuvable', hourglass: 'Trop de monde', 'wifi-off': 'Hors ligne', 'refresh-cw': 'Réessayer', 'loader-circle': 'Chargement' } },
  { title: 'Réglages et admin', icons: { languages: 'Langue', sun: 'Plein soleil', 'sun-medium': 'Clair', moon: 'Sombre', 'sun-moon': 'Automatique', settings: 'Réglages', pencil: 'Modifier', 'trash-2': 'Supprimer', eye: 'Aperçu', 'eye-off': 'Cacher', history: 'Historique', plus: 'Ajouter', minus: 'En partie', 'arrow-up': 'Monter', 'arrow-down': 'Descendre', 'arrow-up-down': 'Trier', 'list-ordered': 'Étapes', 'circle-question-mark': 'Question', 'grip-vertical': 'Déplacer', users: 'Équipe', lock: 'Accès' } },
] as const satisfies readonly { title: string; icons: Readonly<Record<string, string>> }[];
