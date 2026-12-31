# Scripts

Générateurs lancés à la main.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `build-font.py` | Fabrique les deux fichiers de police : Andika (SIL, licence OFL) réduite aux lettres latines africaines avec leurs tons. Renommée Lafia Sans, car la licence réserve le nom Andika. Usage : python build-font.py regular.ttf bold.ttf dossier (demande fonttools et brotli). | Ibra Le Jorgo | 31/12/2026 |
| `build-icons.ts` | Extrait de Lucide les seuls tracés listés dans app/tokens/icon-list.ts (npm run generate:icons). S'arrête si un nom n'existe pas. | Ibra Le Jorgo | 31/12/2026 |
| `build-tokens.ts` | Réécrit app/assets/css/tokens.css à partir de app/tokens/color-tokens.ts (npm run generate:tokens). | Ibra Le Jorgo | 31/12/2026 |
| `build-illustrations.ts` | Tire de LaIllustration.vue des dessins autonomes, couleurs comprises (npm run generate:illustrations) : images de partage et icônes de l'application, où le CSS n'existe pas. | Ibra Le Jorgo | 31/12/2026 |
| `build-vocabulary.ts` | Donne à l'API les noms du design system (npm run generate:vocabulary) : icônes, images, couleurs. Elle refuse ainsi un nom qui n'existe pas. | Ibra Le Jorgo | 31/12/2026 |
| `drop-work-pages.ts` | Retire les pages de travail de la couche (catalogues, essai) du site et de l'admin : elles ne partent jamais en ligne. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lots 1 (bases) et 2 (boutons, liens, SOS) du design system.
- **31/12/2026** : lot F (application installable, API Laravel, admin, mise en ligne).

## Décisions

La police ne se refabrique que pour ajouter des lettres.
