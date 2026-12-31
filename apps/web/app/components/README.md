# Composants du site

Assemblages propres au site, faits de composants `La*`.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `EmergencyNumbers.vue` | Panneau rouge des numéros d'urgence, avec le lien vers tous les autres. | Ibra Le Jorgo | 31/12/2026 |
| `SiteLanguage.vue` | Choix de la langue, avec les langues ouvertes dans l'admin. | Ibra Le Jorgo | 31/12/2026 |
| `SosButton.vue` | SOS dans l'en-tête de chaque écran : les numéros d'urgence à deux appuis de partout. | Ibra Le Jorgo | 31/12/2026 |
| `FireStations.vue` | Pompiers de sa commune : on la choisit une fois, le téléphone la retient, et les numéros de chaque réseau s'affichent. | Ibra Le Jorgo | 31/12/2026 |
| `GuideList.vue` | Liste de fiches : titre, ce qu'on y trouve, icône. | Ibra Le Jorgo | 31/12/2026 |
| `LawList.vue` | Lois récentes, avec leur nom simple et le lien vers le texte officiel. | Ibra Le Jorgo | 31/12/2026 |
| `QuickExit.vue` | Partir vite d'une fiche sensible : une page banale prend sa place, et Retour ne ramène pas à la fiche. | Ibra Le Jorgo | 31/12/2026 |
| `SitePage.vue` | Un écran du site : en-tête, contenu, et mention quand la langue choisie manque. | Ibra Le Jorgo | 31/12/2026 |
| `ForgetMe.vue` | Tout effacer du téléphone, après confirmation. | Ibra Le Jorgo | 31/12/2026 |
| `KeepGuide.vue` | Garder une fiche ou la retirer. Absent d'une fiche sensible : dans un téléphone partagé, la liste parlerait trop. | Ibra Le Jorgo | 31/12/2026 |
| `InstallApp.vue` | Mettre Lafia sur l'écran d'accueil : un bouton là où le navigateur le permet, la marche à suivre sur iPhone, rien ailleurs. | Ibra Le Jorgo | 31/12/2026 |
| `BlockList.vue` | Les blocs d'une page. Sous chaque bloc pas encore relu, le même en français, que la personne peut cacher. | Ibra Le Jorgo | 31/12/2026 |
| `HelpLink.vue` | Au bas de chaque page : dire une erreur ou proposer une traduction. | Ibra Le Jorgo | 31/12/2026 |
| `TranslateCard.vue` | Un texte à traduire : le français, ce que d'autres proposent, et ta version. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lot A des écrans (socle et accueil).
- **31/12/2026** : lot C des écrans (229 Citoyen, pompiers, transitions).
- **31/12/2026** : lot E des écrans (Plus, fiches gardées, information).
- **31/12/2026** : lot F (application installable, API Laravel, admin, mise en ligne).
- **31/12/2026** : sept langues et aide des visiteurs.

## Décisions

- Un composant utile aussi à l'admin va dans `packages/ui`.
