# Bus

Mène chaque commande et chaque question à son traitement.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `Bus.php` | Remet chaque demande à son exécutant, trouvé par son nom : Commands\PublishEntry va à Handlers\PublishEntryHandler. Une commande s'exécute dans une transaction : elle réussit entière ou pas du tout. | Ibra Le Jorgo | 31/12/2026 |
| `Command.php` | Une demande qui change quelque chose. | Ibra Le Jorgo | 31/12/2026 |
| `Query.php` | Une demande qui lit sans rien changer. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lot F (application installable, API Laravel, admin, mise en ligne).
