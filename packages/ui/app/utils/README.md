# Utilitaires

Fonctions pures.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `benin-phone.ts` | Numéro de téléphone béninois : 10 chiffres commençant par 01 depuis fin 2024. Un ancien numéro à 8 chiffres est complété tout seul. | Ibra Le Jorgo | 31/12/2026 |
| `blocks.ts` | Contenu d'une fiche : un type par bloc, ce qui lui manque, et ce qui empêche de publier. | Ibra Le Jorgo | 31/12/2026 |
| `button-class.ts` | Dessin de tous les boutons de Lafia, à un seul endroit : le modifier ici change chaque bouton de l'application. | Ibra Le Jorgo | 31/12/2026 |
| `choice-option.ts` | Une réponse possible, commune à tous les composants de choix. | Ibra Le Jorgo | 31/12/2026 |
| `cn.ts` | Assemble des classes Tailwind : la dernière d'un même rôle gagne. tailwind-merge apprend nos noms, sinon il confondrait text-label (taille) et text-ink (couleur). | Ibra Le Jorgo | 31/12/2026 |
| `content-block.ts` | Contenu d'une fiche tel que l'admin le fournira. | Ibra Le Jorgo | 31/12/2026 |
| `data-column.ts` | Colonnes et tri d'un tableau. Le tri est fait par l'API ; ici, on dit seulement ce qui est demandé. | Ibra Le Jorgo | 31/12/2026 |
| `error-kind.ts` | Traduit un code technique en situation simple. Le code lui-même n'est jamais montré. | Ibra Le Jorgo | 31/12/2026 |
| `field-class.ts` | Dessin de tout ce qui se remplit ou se choisit (champ, ligne de choix, pastille, liste ouverte), à un seul endroit. | Ibra Le Jorgo | 31/12/2026 |
| `field-issue.ts` | Contrôle d'un champ d'une ligne : ce qui manque ou ne va pas, sans texte affiché (le composant choisit la traduction). | Ibra Le Jorgo | 31/12/2026 |
| `fill-text.ts` | Remplit un texte traduit : « Rien pour {query} ». | Ibra Le Jorgo | 31/12/2026 |
| `format-day.ts` | Date écrite en toutes lettres (« 31 décembre 2026 »). | Ibra Le Jorgo | 31/12/2026 |
| `link-kind.ts` | Nature d'une adresse. Les adresses viennent de l'admin : tout ce qui n'est pas reconnu (javascript:, data:) est refusé. | Ibra Le Jorgo | 31/12/2026 |
| `move-item.ts` | Change un élément de place dans une liste, sans toucher à la liste reçue. | Ibra Le Jorgo | 31/12/2026 |
| `nav-entry.ts` | Entrée du menu principal, et choix de celle qui correspond à la page affichée. Les entrées viennent de l'admin. | Ibra Le Jorgo | 31/12/2026 |
| `rewrite-input.ts` | Réécrit ce qui vient d'être saisi (chiffres seulement, numéro par paires) sans déplacer le curseur. Vaut pour la frappe, le collage, la dictée et le remplissage automatique. | Ibra Le Jorgo | 31/12/2026 |
| `search-text.ts` | Recherche tolérante : sans accents, tons, majuscules ni lettres propres au fon et au yoruba (« ɖ » se trouve en tapant « d »). Repris de MetArt, étendu aux langues du Bénin. | Ibra Le Jorgo | 31/12/2026 |
| `surface-class.ts` | Dessin de tout ce qui montre un contenu (carte, badge, encadré, tissu), à un seul endroit. | Ibra Le Jorgo | 31/12/2026 |
| `swipe.ts` | Décide si un panneau tiré vers le bas se ferme ou revient en place. | Ibra Le Jorgo | 31/12/2026 |
| `theme-script.ts` | Script de tête : pose le thème avant le premier affichage, donc aucun éclair blanc en sombre. | Ibra Le Jorgo | 31/12/2026 |
| `toast-queue.ts` | File des messages passagers : pas de doublon, et jamais plus que l'écran n'en supporte. | Ibra Le Jorgo | 31/12/2026 |
| `page-move.ts` | Sens d'un changement d'écran : on avance, on revient, ou on change de rubrique. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lots 1 (bases) et 2 (boutons, liens, SOS) du design system.
- **31/12/2026** : lot 3 (champs, choix, recherche, filtres), adapté de MetArt.
- **31/12/2026** : lot 4 (cartes, listes, badges, blocs d'une fiche) ; toutes les mesures nommées dans `measures.css`.
- **31/12/2026** : lot 5 (chargement, vide, erreur, hors ligne, messages, fenêtres), en partie repris de MetArt.
- **31/12/2026** : lot 6 (barre du bas, menu à gauche, en-tête, cadre des écrans).
- **31/12/2026** : lot 7 (tableaux, éditeur de blocs, traductions de l'admin).
- **31/12/2026** : ajustements pour les écrans du site (lot A).
- **31/12/2026** : lot C des écrans (229 Citoyen, pompiers, transitions).

## Décisions

Le dessin de tous les boutons est dans `button-class.ts`, et nulle part ailleurs.
