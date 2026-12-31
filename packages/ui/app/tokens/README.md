# Jetons

Couleurs et icônes : les sources, et le fichier d'icônes généré.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `behavior.ts` | Réglages de comportement : durées et seuils, à un seul endroit. | Ibra Le Jorgo | 31/12/2026 |
| `color-tokens.ts` | Source unique des couleurs de Lafia, dans les trois modes. Toute modification se fait ici, puis `npm run generate:tokens` réécrit tokens.css. L'admin s'appuiera sur les paires pour refuser une couleur illisible. | Ibra Le Jorgo | 31/12/2026 |
| `contrast.ts` | Calcul du contraste entre deux couleurs (WCAG 2). Sert au test des jetons, à la page /design-system, puis à l'admin avant d'enregistrer un thème. | Ibra Le Jorgo | 31/12/2026 |
| `icon-list.ts` | Icônes de Lafia : nom Lucide et sens dans l'application. En ajouter une ici, puis `npm run generate:icons`. Seules celles-ci partent dans le navigateur (MetArt avait chargé 9 955 icônes d'un coup). | Ibra Le Jorgo | 31/12/2026 |
| `icons.generated.ts` | Généré : tracés des icônes de la liste | Ibra Le Jorgo | 31/12/2026 |
| `render-tokens.ts` | Écrit le contenu de tokens.css à partir des jetons. Séparé du script pour que le test vérifie que le fichier est à jour. | Ibra Le Jorgo | 31/12/2026 |
| `illustrations.generated.ts` | Fourni par Laravel. | Laravel | 31/12/2026 |

## Historique

- **31/12/2026** : création, lots 1 (bases) et 2 (boutons, liens, SOS) du design system.
- **31/12/2026** : lot 4 (cartes, listes, badges, blocs d'une fiche) ; toutes les mesures nommées dans `measures.css`.
- **31/12/2026** : lot 5 (chargement, vide, erreur, hors ligne, messages, fenêtres), en partie repris de MetArt.
- **31/12/2026** : lot 6 (barre du bas, menu à gauche, en-tête, cadre des écrans).
- **31/12/2026** : lot 7 (tableaux, éditeur de blocs, traductions de l'admin).
- **31/12/2026** : ajustements pour les écrans du site (lot A).
- **31/12/2026** : lot F (application installable, API Laravel, admin, mise en ligne).

## Décisions

Modifier `color-tokens.ts` puis `npm run generate:tokens`, ou `icon-list.ts` puis `npm run generate:icons`.
