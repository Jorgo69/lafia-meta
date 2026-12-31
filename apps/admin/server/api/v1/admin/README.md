# Passage vers l'API

Le navigateur ne parle qu'à l'admin, qui passe la demande à Laravel.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `[...path].ts` | Passe les demandes de l'admin à Laravel. Le navigateur ne parle qu'à l'admin : les cookies de session restent chez elle, sans réglage entre domaines. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lot F (application installable, API Laravel, admin, mise en ligne).
