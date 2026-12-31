# Tests rapides

Règles pures et garde-fous, sans navigateur.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `admin.test.ts` | Règles de l'admin : tri, pages, ordre des blocs, blocs complets, publication. | Ibra Le Jorgo | 31/12/2026 |
| `content.test.ts` | Règles d'affichage : adresses acceptées ou refusées, dessin complet pour chaque badge, encadré et tissu. | Ibra Le Jorgo | 31/12/2026 |
| `feedback.test.ts` | Règles des retours : situation d'erreur, file des messages, geste qui ferme un panneau, dates. | Ibra Le Jorgo | 31/12/2026 |
| `fields.test.ts` | Règles de saisie : téléphone béninois, recherche tolérante, contrôle des champs, dessin d'un champ, textes complets. | Ibra Le Jorgo | 31/12/2026 |
| `guards.test.ts` | Garde-fous du design system : aucune valeur écrite à la main dans un composant, fichiers courts, signature, README à jour, catalogue complet. | Ibra Le Jorgo | 31/12/2026 |
| `navigation.test.ts` | Entrée du menu allumée selon la page affichée. | Ibra Le Jorgo | 31/12/2026 |
| `rules.test.ts` | Règles pures : thème appliqué, dessin des boutons, fusion des classes. | Ibra Le Jorgo | 31/12/2026 |
| `tokens.test.ts` | Vérifie les couleurs : contraste suffisant dans les trois modes, fichier CSS à jour. | Ibra Le Jorgo | 31/12/2026 |
| `motion.test.ts` | Sens des changements d'écran. | Ibra Le Jorgo | 31/12/2026 |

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

Les garde-fous font échouer les tests si une règle du design system est oubliée.
