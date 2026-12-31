/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 14:44
 * @ Description: Réglages de comportement : durées et seuils, à un seul endroit.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 17:10 (lot 5 : retours et fenêtres ; lot 6 : navigation ; lot 7 : admin)
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 20:10 (écrans, lot D)
 */

/** Temps d'affichage d'une réussite avant que le bouton revienne au repos. */
export const DONE_DURATION_MS = 2000;

/** Temps d'affichage d'un message passager sous un champ. */
export const FLASH_DURATION_MS = 5000;

/** Au-delà de ce nombre d'options, une liste montre une recherche : taper trois lettres va plus vite que parcourir. */
export const LIST_SEARCH_FROM = 8;

/** Longueur d'une recherche : assez pour une phrase dictée. */
export const SEARCH_MAX_LENGTH = 200;

/** Messages passagers : temps d'affichage, assez long pour qui lit lentement. */
export const TOAST_DURATION_MS = 6000;

/** Message avec une action (« Annuler ») : le temps de décider. */
export const TOAST_ACTION_DURATION_MS = 10_000;

/** Messages affichés à la fois : au-delà, ils couvriraient l'écran du téléphone. */
export const TOAST_MAX = 3;

/** Chargement qui dure : on le dit, pour que personne ne croie l'application bloquée. */
export const SLOW_AFTER_MS = 6000;

/** Lignes ou cartes vides dessinées pendant un chargement. */
export const LOADING_COUNT = 3;

/** Panneau tiré vers le bas : part de sa hauteur au-delà de laquelle il se ferme. */
export const SWIPE_CLOSE_RATIO = 0.25;

/** Ou vitesse du geste, en pixels par milliseconde. */
export const SWIPE_CLOSE_SPEED = 0.6;

/** Déplacement en dessous duquel le geste reste un simple appui. */
export const SWIPE_START_PX = 8;

/** Repère du contenu d'une page, visé par « Aller au contenu ». */
export const CONTENT_ID = 'contenu';

/** Élément tiré près du bord de l'écran : distance où la page défile, et pas de ce défilement. */
export const DRAG_EDGE_PX = 80;
export const DRAG_SCROLL_PX = 12;

/** Lignes d'une page de tableau. */
export const TABLE_PAGE_SIZE = 20;

/** Fiches montrées d'un coup dans une longue liste ; « Voir plus » en ajoute autant. */
export const LIST_STEP = 20;
