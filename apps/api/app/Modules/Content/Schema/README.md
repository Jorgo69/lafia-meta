# Modèle des contenus

Décrit chaque nature : l'admin et l'API suivent : contenus et traductions.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `BlockDefinitions.php` | Champs de chaque bloc d'une fiche. Mêmes natures que BlockKind dans le design system. | Ibra Le Jorgo | 31/12/2026 |
| `ContentSchema.php` | Toutes les natures de contenu. Ajouter un champ ici suffit : l'admin, le contrôle et la traduction suivent. | Ibra Le Jorgo | 31/12/2026 |
| `Definition.php` | Une nature de contenu : ses noms, ses champs, et si l'équipe doit confirmer l'information. | Ibra Le Jorgo | 31/12/2026 |
| `DesignVocabulary.php` | Noms permis par le design system (icônes, images, couleurs), lus dans contract/design.json que le front fabrique. | Ibra Le Jorgo | 31/12/2026 |
| `Field.php` | Un champ : son nom, sa nature, ce que l'équipe lit au-dessus. Le contrôle, le formulaire et la traduction en découlent. | Ibra Le Jorgo | 31/12/2026 |
| `OriginalTexts.php` | Textes d'origine des boutons et messages, écrits dans le code du site. L'admin n'enregistre que ce qui change. | Ibra Le Jorgo | 31/12/2026 |
| `ServiceDefinitions.php` | Champs des urgences, codes USSD, pharmacies et conseils. | Ibra Le Jorgo | 31/12/2026 |
| `SiteDefinitions.php` | Champs des droits, des pages et des réglages du site. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lot F (application installable, API Laravel, admin, mise en ligne).
