# @lafia/web

Site public de Lafia : urgences, droits, services du quotidien. Sans compte.

| Commande, depuis la racine | Effet |
|---|---|
| `npm run dev:web` | Ouvre le site sur http://localhost:3300 |
| `npm run dev:web:telephone` | Pareil, accessible depuis un téléphone sur le même wifi |
| `npm test -w @lafia/web` | Tests rapides |
| `npm run build -w @lafia/web && npm run test:e2e -w @lafia/web` | Tests dans les navigateurs |

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `nuxt.config.ts` | Site public de Lafia, bâti sur @lafia/ui. Les pages de travail de la couche (catalogues, essai) en sont retirées. | Ibra Le Jorgo | 31/12/2026 |
| `playwright.config.ts` | Parcours du site construit, dans Chromium, Firefox et WebKit, au bureau et au téléphone. | Ibra Le Jorgo | 31/12/2026 |
| `vitest.config.ts` | Tests rapides du site : contenu d'essai et recherche, sans navigateur. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lot A des écrans (socle et accueil).

## Décisions

- Le contenu passe par `useContent`, puis par `server/api/v1`. Avec `NUXT_API_ORIGIN`, il vient de l'API Laravel ; sans, de la copie embarquée.
- Une panne de l'API ne vide jamais le site : dernière bonne réponse, puis copie embarquée.
