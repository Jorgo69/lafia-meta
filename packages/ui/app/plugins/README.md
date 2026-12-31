# Plugins

Démarrage de l'interface.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `online.client.ts` | Suit la connexion du téléphone et la partage à toute l'application. | Ibra Le Jorgo | 31/12/2026 |
| `theme.client.ts` | Relit le thème choisi une fois la page montée, suit la préférence du téléphone et pose data-theme. | Ibra Le Jorgo | 31/12/2026 |
| `motion.client.ts` | Dit au CSS dans quel sens l'écran change (data-move), juste avant le mouvement. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lots 1 (bases) et 2 (boutons, liens, SOS) du design system.
- **31/12/2026** : lot 5 (chargement, vide, erreur, hors ligne, messages, fenêtres), en partie repris de MetArt.
- **31/12/2026** : lot 6 (barre du bas, menu à gauche, en-tête, cadre des écrans).
- **31/12/2026** : lot 7 (tableaux, éditeur de blocs, traductions de l'admin).
- **31/12/2026** : lot C des écrans (229 Citoyen, pompiers, transitions).

## Décisions

`data-theme` n'est jamais écrit côté serveur : l'hydratation remettrait le mode clair.
