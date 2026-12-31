# Services

Règles partagées entre plusieurs traitements : contenus et traductions.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `ContentChecker.php` | Contrôle un contenu selon ses champs. Rend le contenu propre (aucune clé inconnue) et les défauts, champ par champ. Un brouillon peut être incomplet, jamais mal formé. | Ibra Le Jorgo | 31/12/2026 |
| `ContentVersion.php` | Numéro du contenu visible. Il avance à chaque changement : les copies gardées (serveur, téléphones) savent alors qu'elles sont vieilles. | Ibra Le Jorgo | 31/12/2026 |
| `EntryAccess.php` | Les réglages du site (menu, langues, textes, couleurs) demandent un droit de plus que les contenus. | Ibra Le Jorgo | 31/12/2026 |
| `EntryUsage.php` | Dit si un élément sert encore ailleurs : retirer un réseau ne doit pas laisser ses codes sans réseau. | Ibra Le Jorgo | 31/12/2026 |
| `RevisionLog.php` | Garde la trace de chaque action sur un élément : qui, quand, et le contenu à ce moment. | Ibra Le Jorgo | 31/12/2026 |
| `SlugMaker.php` | Fabrique l'adresse d'un élément. Elle ne change plus ensuite : un lien partagé doit rester bon. | Ibra Le Jorgo | 31/12/2026 |
| `TranslatableTexts.php` | Trouve tous les textes à traduire d'un contenu, et y replace leurs traductions. Un bloc est repéré par son nom, pas par son rang : le déplacer ne perd pas la traduction. | Ibra Le Jorgo | 31/12/2026 |
| `EditionGuard.php` | Deux personnes sur le même élément : la seconde est prévenue, rien n'est écrasé ni confirmé sans avoir été vu. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lot F (application installable, API Laravel, admin, mise en ligne).
- **31/12/2026** : lot F (application installable, API Laravel, admin, mise en ligne).
