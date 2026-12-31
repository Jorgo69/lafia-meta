# Tests rapides

Règles vérifiées sans navigateur.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `content.test.ts` | Contenu d'essai : adresses justes et uniques, recherche avec les mots des gens, secours toujours là. | Ibra Le Jorgo | 31/12/2026 |
| `content-source.test.ts` | Panne de l'API : le site garde sa dernière réponse, sinon sa copie ; il ne fait jamais revenir une fiche retirée. | Ibra Le Jorgo | 31/12/2026 |
| `pwa.test.ts` | Règles de l'application installée : coupe des titres partagés, liste complète du contenu hors ligne. | Ibra Le Jorgo | 31/12/2026 |
| `saved-content.ts` | Contenu embarqué dans le site, lu comme le ferait le serveur. Écrit par php artisan lafia:snapshot. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lot A des écrans (socle et accueil).
- **31/12/2026** : lot F (application installable, API Laravel, admin, mise en ligne).

## Décisions

- Les garde-fous communs vivent dans `packages/ui/test/guards.test.ts`.
