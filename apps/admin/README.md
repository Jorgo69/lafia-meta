# @lafia/admin

Outil de l'équipe : contenus, traductions, lois, couleurs, textes, personnes et rôles.

| Commande, depuis la racine | Effet |
|---|---|
| `npm run dev:admin` | Ouvre l'admin sur http://localhost:3400 (l'API doit tourner sur 8010) |
| `npm test -w @lafia/admin` | Tests rapides |
| `npm run build -w @lafia/admin && npm run test:e2e -w @lafia/admin` | Tests dans les navigateurs, sur une base à part |

`NUXT_API_ORIGIN` : adresse de l'API. `NUXT_PUBLIC_SITE_URL` : adresse du site, pour « Voir sur le site ».


## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `nuxt.config.ts` | Admin de Lafia, bâtie sur @lafia/ui. Tout se dessine dans le navigateur : rien ici n'a à être trouvé par un moteur de recherche. | Ibra Le Jorgo | 31/12/2026 |
| `playwright.config.ts` | Parcours de l'admin construite, avec sa propre API et sa propre base, jamais les vraies. | Ibra Le Jorgo | 31/12/2026 |
| `vitest.config.ts` | Tests rapides de l'admin : calculs sans navigateur. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lot F (application installable, API Laravel, admin, mise en ligne).

## Décisions

- Les formulaires suivent le modèle donné par l'API : ajouter un champ ou une nature se fait dans `apps/api`, sans écran de plus.
- L'API contrôle tous les droits. L'admin cache seulement ce qui serait refusé.
- Aucun essai ne touche la vraie base : les parcours lancent leur propre API.
