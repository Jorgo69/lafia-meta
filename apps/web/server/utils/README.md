# Outils du serveur

D'où vient le contenu, et comment dessiner une image.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `artwork.ts` | Dessins hors de l'écran : icônes de l'application et images de partage, en PNG, avec les couleurs et la police du design system. | Ibra Le Jorgo | 31/12/2026 |
| `content-source.ts` | D'où vient le contenu : l'API d'abord, sinon sa dernière bonne réponse, sinon la copie embarquée. Une panne de l'API ne vide jamais le site. | Ibra Le Jorgo | 31/12/2026 |
| `site-content.ts` | Lecture du contenu par le serveur du site, à la même source que les écrans. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lot F (application installable, API Laravel, admin, mise en ligne).
