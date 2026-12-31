# Traitements

Un par commande ou question : contenus et traductions.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `ArchiveEntryHandler.php` | Retire du site ou remet. Rien n'est perdu. | Ibra Le Jorgo | 31/12/2026 |
| `ConfirmEntriesHandler.php` | Pose ou retire la date de confirmation ; la mention « à confirmer » du site suit. | Ibra Le Jorgo | 31/12/2026 |
| `CreateEntryHandler.php` | Crée un brouillon, avec une adresse tirée de son nom. | Ibra Le Jorgo | 31/12/2026 |
| `DeleteEntryHandler.php` | Supprime un brouillon que personne n'a vu. Un élément publié se retire, il ne se supprime pas. | Ibra Le Jorgo | 31/12/2026 |
| `DropDraftHandler.php` | Revient au contenu publié. | Ibra Le Jorgo | 31/12/2026 |
| `FindEntryHandler.php` | Charge un élément et ses dernières actions. | Ibra Le Jorgo | 31/12/2026 |
| `ImportContentHandler.php` | Ajoute les contenus de départ, déjà publiés. Ne touche jamais à un élément qui existe : le travail de l'équipe passe avant. | Ibra Le Jorgo | 31/12/2026 |
| `ListEntriesHandler.php` | Liste et trie les éléments pour l'admin. | Ibra Le Jorgo | 31/12/2026 |
| `ListTextsHandler.php` | Met face à face chaque texte publié et sa traduction. | Ibra Le Jorgo | 31/12/2026 |
| `OverviewHandler.php` | Compte ce qui attend l'équipe. | Ibra Le Jorgo | 31/12/2026 |
| `PublishEntryHandler.php` | Publie le brouillon. Une information modifiée perd sa confirmation : personne n'a encore vérifié la nouvelle version. | Ibra Le Jorgo | 31/12/2026 |
| `ReorderEntriesHandler.php` | Range les éléments dans l'ordre reçu. | Ibra Le Jorgo | 31/12/2026 |
| `SaveDraftHandler.php` | Range les changements à côté du contenu publié. | Ibra Le Jorgo | 31/12/2026 |
| `SaveTranslationHandler.php` | Garde une traduction avec l'original du moment. Vide, elle s'efface. | Ibra Le Jorgo | 31/12/2026 |
| `ImportTranslationsHandler.php` | Pose les traductions de départ, montrées mais pas relues. Ne touche jamais à une traduction qui existe : le travail de l'équipe passe avant. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lot F (application installable, API Laravel, admin, mise en ligne).
- **31/12/2026** : sept langues et aide des visiteurs.
