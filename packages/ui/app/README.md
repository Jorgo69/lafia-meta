# Application partagée

Tout ce que la couche apporte au site et à l'admin. Chaque dossier a son README.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `app.vue` | Racine de toute application Lafia : la page, les messages et l'annonce des pages. | Ibra Le Jorgo | 31/12/2026 |
| `error.vue` | Page affichée quand une adresse n'existe pas ou qu'une page plante, dans le site comme dans l'admin. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : lot 5, page d'erreur commune.

## Décisions

Le site peut remplacer `error.vue` par la sienne : Nuxt prend d'abord celle de l'application.
