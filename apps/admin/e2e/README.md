# Parcours de l'admin

Dans cinq navigateurs, avec une API et une base à part. Les vraies données ne sont jamais touchées.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `access.spec.ts` | Qui entre et ce que chacun peut faire : mauvais mot de passe, session finie, rôle limité, équipe. | Ibra Le Jorgo | 31/12/2026 |
| `accounts.ts` | Comptes d'essai (les mêmes que apps/api/tests/E2eSeeder.php) et sessions gardées pendant les parcours. | Ibra Le Jorgo | 31/12/2026 |
| `content.spec.ts` | Écrire, publier, retirer, confirmer et ranger un contenu, et ce que le site en voit. | Ibra Le Jorgo | 31/12/2026 |
| `screens.spec.ts` | Chaque écran de l'admin : accessible dans les trois modes, sans erreur, sans débordement, rien sous le menu. | Ibra Le Jorgo | 31/12/2026 |
| `sessions.setup.ts` | Ouvre une session par compte d'essai, par le vrai écran de connexion. | Ibra Le Jorgo | 31/12/2026 |
| `start-api.sh` | Lance l'API des parcours sur une base neuve, à part : la vraie base n'est jamais touchée. | Ibra Le Jorgo | 31/12/2026 |
| `work.spec.ts` | Traduire, trier les lois, changer les couleurs et les phrases. | Ibra Le Jorgo | 31/12/2026 |
| `together.spec.ts` | Deux personnes sur le même élément : la seconde est prévenue et rien n'est écrasé. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lot F (application installable, API Laravel, admin, mise en ligne).
- **31/12/2026** : lot F (application installable, API Laravel, admin, mise en ligne).
