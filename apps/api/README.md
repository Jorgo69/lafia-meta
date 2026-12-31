# API de Lafia

Laravel 13, PHP 8.3. Elle garde les contenus, les sert au site, et reçoit l'admin.

| Commande, depuis `apps/api` | Effet |
|---|---|
| `php artisan serve --port=8010` | Lance l'API |
| `php artisan migrate --seed` | Prépare la base et les rôles |
| `php artisan lafia:import` | Ajoute les contenus de départ qui manquent |
| `php artisan lafia:manager` | Crée un compte qui a tous les droits |
| `php artisan lafia:snapshot` | Met à jour la copie de secours embarquée dans le site |
| `php artisan lafia:watch-laws` | Cherche les nouvelles lois |
| `php artisan lafia:backup` | Copie la base |
| `php artisan test` | Tests |
| `./vendor/bin/pint` | Mise en forme (`pint.json` garde nos signatures d'un seul bloc) |

## Rangement

| Dossier | Rôle |
|---|---|
| `app/Modules/Content` | Contenus et traductions. `Schema/` décrit chaque nature : l'admin dessine ses formulaires à partir de là |
| `app/Modules/Site` | Contenu public, prêt à afficher |
| `app/Modules/Laws` | Veille du site officiel des lois |
| `app/Modules/Team` | Personnes, rôles, connexion |
| `app/Modules/Community` | Aide des visiteurs : proposer, confirmer, signaler |
| `app/Shared` | Bus des commandes et refus communs |
| `contract/` | `openapi.json`, écrit depuis les types du site (`npm run generate:contract -w @lafia/web`) ; `texts.json`, textes d'origine (`generate:texts`). Ne pas modifier à la main |
| `database/content` | Contenus de départ, un fichier par nature |

## Historique

- **31/12/2026** : création.

## Décisions

- Chaque demande suit le même chemin : contrôleur, commande ou question, traitement. Aucune règle dans un contrôleur ou un modèle.
- Les réponses publiques sont contrôlées contre le contrat dans les tests : si le site change un type, l'API échoue ici, pas chez les visiteurs.
- Un contenu publié et son brouillon vivent à part : écrire ne change jamais le site.
- Modifier un contenu confirmé retire sa confirmation à la publication.
