# Commandes

Contenus de départ, compte, copie de secours, lois, sauvegarde.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `BackupCommand.php` | Copie la base dans un fichier daté et ne garde que les dernières. Marche pendant que l'admin écrit. | Ibra Le Jorgo | 31/12/2026 |
| `CreateManagerCommand.php` | Crée le premier compte de l'admin. Le mot de passe se tape, il n'est ni affiché ni gardé dans l'historique du terminal. | Ibra Le Jorgo | 31/12/2026 |
| `ImportContentCommand.php` | Ajoute les contenus de départ qui manquent. Peut se relancer : rien d'existant n'est touché. | Ibra Le Jorgo | 31/12/2026 |
| `SnapshotCommand.php` | Écrit la copie de secours du site : tout le contenu public en français, embarqué dans le site pour qu'il survive à une panne de l'API. | Ibra Le Jorgo | 31/12/2026 |
| `WatchLawsCommand.php` | Veille des lois : repère les textes nouveaux du site officiel. Une personne décide ensuite dans l'admin. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lot F (application installable, API Laravel, admin, mise en ligne).
