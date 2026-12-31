# Composables

Contenu, langue, textes et recherche du site.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `useContent.ts` | Seule porte d'entrée du contenu : l'adresse, la langue et l'erreur se règlent ici, pas dans les écrans. | Ibra Le Jorgo | 31/12/2026 |
| `useLanguage.ts` | Langue choisie, gardée un an sur l'appareil. Lue par le serveur : la page arrive déjà dans la bonne langue. | Ibra Le Jorgo | 31/12/2026 |
| `useSearchQuery.ts` | Mot cherché, gardé d'un écran à l'autre. Jamais dans l'adresse : l'historique d'un téléphone partagé ne doit pas trahir quelqu'un. | Ibra Le Jorgo | 31/12/2026 |
| `useSite.ts` | Réglages communs des écrans. Sans réponse de l'API, ceux embarqués dans le site prennent le relais. | Ibra Le Jorgo | 31/12/2026 |
| `useWebTexts.ts` | Textes propres au site, hors contenu. Remplaçables par les traductions de l'admin, comme useUiTexts. | Ibra Le Jorgo | 31/12/2026 |
| `useContentState.ts` | Ce qu'un écran montre selon son contenu : attente, erreur avec nouvel essai, ou page introuvable. | Ibra Le Jorgo | 31/12/2026 |
| `useShare.ts` | Partager l'écran : le menu du téléphone s'il existe, sinon le lien est copié. | Ibra Le Jorgo | 31/12/2026 |
| `useKeptChoice.ts` | Choix retenu dans le téléphone (commune, réseau) : on ne le redemande pas à la visite suivante. | Ibra Le Jorgo | 31/12/2026 |
| `useForget.ts` | Efface tout ce que Lafia retient dans le téléphone : langue, commune, réseau, affichage, fiches gardées. | Ibra Le Jorgo | 31/12/2026 |
| `useKeptGuides.ts` | Fiches gardées par la personne. La liste vit dans le téléphone seulement : le serveur ne la voit jamais. | Ibra Le Jorgo | 31/12/2026 |
| `useInstall.ts` | Installer Lafia sur le téléphone : ce que le navigateur permet, et la demande elle-même. | Ibra Le Jorgo | 31/12/2026 |
| `useSiteLook.ts` | Applique au site ce que l'admin règle : textes, couleurs, nom dans l'onglet. À appeler une fois, dans le cadre du site. | Ibra Le Jorgo | 31/12/2026 |
| `useCommunity.ts` | Envoie l'aide d'une personne : traduction, avis, erreur signalée. Le téléphone tire un numéro au hasard, pour ne pas compter deux fois. | Ibra Le Jorgo | 31/12/2026 |
| `useFrenchShown.ts` | Le français reste-t-il sous une traduction pas encore relue ? Oui, tant que la personne ne le cache pas. | Ibra Le Jorgo | 31/12/2026 |
| `useLanguageOptions.ts` | Langues à choisir, avec où en est chacune : la personne sait à quoi s'attendre avant de toucher. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lot A des écrans (socle et accueil).
- **31/12/2026** : lot C des écrans (229 Citoyen, pompiers, transitions).
- **31/12/2026** : lot D des écrans (codes USSD, pharmacies, conseils).
- **31/12/2026** : lot E des écrans (Plus, fiches gardées, information).
- **31/12/2026** : lot F (application installable, API Laravel, admin, mise en ligne).
- **31/12/2026** : sept langues et aide des visiteurs.

## Décisions

- Le mot cherché ne va ni dans l'adresse, ni au serveur : un téléphone se partage.
