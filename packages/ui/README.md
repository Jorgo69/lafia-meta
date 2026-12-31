# @lafia/ui

Couche Nuxt partagée par le site et l'admin de Lafia : couleurs, police, icônes et composants `La*`. Les écrans n'utilisent que ces composants : en modifier un le change partout.

## Lancer

Depuis la racine du dépôt :

| Commande | Effet |
|---|---|
| `npm run dev:ui` | Ouvre le catalogue sur http://localhost:3200/design-system |
| `npm run dev:ui:telephone` | Pareil, accessible depuis un téléphone sur le même wifi (`http://<adresse-du-PC>:3200`) |
| `npm test -w @lafia/ui` | Tests rapides |
| `npm run build -w @lafia/ui && npm run test:e2e -w @lafia/ui` | Tests dans Chromium, Firefox et WebKit |
| `PORT=3201 npm run test:e2e -w @lafia/ui` | Les mêmes, si le catalogue tourne déjà sur 3200 |
| `npm run typecheck -w @lafia/ui` | Vérification des types |

Installer avec npm 11 (Node 24) : npm 10 s'arrête sur « Cannot read properties of null (reading 'edgesOut') ».

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `nuxt.config.ts` | Couche Nuxt @lafia/ui, étendue par le site et l'admin : jetons, police, thème posé avant l'affichage, composants La*, page /design-system. | Ibra Le Jorgo | 31/12/2026 |
| `playwright.config.ts` | Parcours de /design-system dans de vrais navigateurs : Chromium, Firefox et WebKit (moteur de Safari), au bureau et au téléphone. | Ibra Le Jorgo | 31/12/2026 |
| `vitest.config.ts` | Tests rapides de la couche : jetons, garde-fous et règles pures, sans navigateur. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lots 1 (bases) et 2 (boutons, liens, SOS) du design system.

## Décisions

- **Une seule source pour les couleurs** : `app/tokens/color-tokens.ts`. Le CSS en est généré, et le test refuse un contraste trop faible. L'admin utilisera la même règle.
- **Aucune valeur par défaut de Tailwind** : une couleur ou une taille hors du design system n'a pas de classe.
- **`data-force`** fige le survol, l'appui et le focus dans le catalogue ; il ne sert à rien d'autre.
- **Textes des composants** dans `useUiTexts`, remplaçables par les traductions de l'admin.
- **Méthode et plusieurs fichiers repris de MetArt**, avec l'accord de Jorgo, puis adaptés.
