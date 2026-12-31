# Styles

Styles de base et jetons.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `main.css` | Tailwind CSS v4 branché sur les jetons de Lafia. Les couleurs, tailles, rayons et graisses par défaut de Tailwind sont retirés : une valeur hors du design system n'a tout simplement pas de classe. | Ibra Le Jorgo | 31/12/2026 |
| `measures.css` | Toutes les mesures de Lafia, nommées par rôle : espacements, tailles, traits, arrondis, textes, largeurs. Un composant ne connaît que ces noms. La grille chiffrée de Tailwind est retirée : `h-14` ou `p-4` ne font plus rien. | Ibra Le Jorgo | 31/12/2026 |
| `tokens.css` | Généré : variables des trois modes et classes Tailwind | Ibra Le Jorgo | 31/12/2026 |
| `motion.css` | Mouvement d'un écran à l'autre : on entre dans une page par la droite, on en sort vers la droite, le menu reste en place et son rond glisse. Navigateur trop ancien ou mouvements réduits : le changement est immédiat. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lots 1 (bases) et 2 (boutons, liens, SOS) du design system.
- **31/12/2026** : lot 4 (cartes, listes, badges, blocs d'une fiche) ; toutes les mesures nommées dans `measures.css`.
- **31/12/2026** : lot 5 (chargement, vide, erreur, hors ligne, messages, fenêtres), en partie repris de MetArt.
- **31/12/2026** : lot 6 (barre du bas, menu à gauche, en-tête, cadre des écrans).
- **31/12/2026** : lot 7 (tableaux, éditeur de blocs, traductions de l'admin).
- **31/12/2026** : ajustements pour les écrans du site (lot A).
- **31/12/2026** : lot C des écrans (229 Citoyen, pompiers, transitions).

## Décisions

Les valeurs par défaut de Tailwind sont retirées avant l'import des jetons, sinon elles les effaceraient.
Toutes les mesures sont dans `measures.css`, en `@theme static` pour que le code puisse les lire. La grille chiffrée de Tailwind est retirée : `h-14` ne produit rien.
