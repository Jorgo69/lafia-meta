# Composables

Comportements partagés.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `useAction.ts` | Déroulé d'une action lancée par un bouton : attente, réussite affichée un instant, échec qui propose de réessayer. Un second appui pendant l'attente ne fait rien. | Ibra Le Jorgo | 31/12/2026 |
| `useAdminTexts.ts` | Textes des composants de l'admin. Séparés de useUiTexts : les visiteurs ne les téléchargent pas. | Ibra Le Jorgo | 31/12/2026 |
| `useAppBack.ts` | Flèche de retour : l'écran d'avant dans Lafia, sinon la page parente. Jamais une sortie du site. | Ibra Le Jorgo | 31/12/2026 |
| `useBackClose.ts` | Le bouton Retour du téléphone ferme la fenêtre ouverte au lieu de quitter la page. Repris de MetArt. | Ibra Le Jorgo | 31/12/2026 |
| `useDial.ts` | Appeler un numéro : un appui appelle au téléphone, et copie sur un ordinateur, qui n'appelle pas. | Ibra Le Jorgo | 31/12/2026 |
| `useField.ts` | Lien entre LaField et le champ qu'il entoure : identifiants, erreur, message passager, compteur. Un champ posé seul fonctionne aussi. | Ibra Le Jorgo | 31/12/2026 |
| `useNavigation.ts` | Menu principal : entrée allumée, et retour en haut quand on touche la page où l'on est déjà. | Ibra Le Jorgo | 31/12/2026 |
| `useOnline.ts` | Dit si le téléphone a une connexion. Suivi par plugins/online.client.ts, après le montage. | Ibra Le Jorgo | 31/12/2026 |
| `useReorder.ts` | Déplace un élément d'une liste en le tirant par sa poignée, à la souris ou au doigt. Le clavier passe par les boutons Monter et Descendre. | Ibra Le Jorgo | 31/12/2026 |
| `useSwipeClose.ts` | Panneau tiré vers le bas par sa poignée : il suit le doigt, puis se ferme ou revient. | Ibra Le Jorgo | 31/12/2026 |
| `useTheme.ts` | Thème de l'interface. Le choix gardé sur l'appareil est relu après le montage (plugins/theme.client.ts), jamais pendant l'hydratation. | Ibra Le Jorgo | 31/12/2026 |
| `useToast.ts` | Messages passagers : n'importe quel écran en envoie, LaToaster les affiche. Repris de MetArt. | Ibra Le Jorgo | 31/12/2026 |
| `useUiTexts.ts` | Textes que les composants portent eux-mêmes. En français par défaut ; l'application les remplacera par les traductions venues de l'admin. | Ibra Le Jorgo | 31/12/2026 |
| `useWideScreen.ts` | Grand écran (1024 px et plus) : une liste s'ouvre sous le champ plutôt qu'en panneau. Lu après le montage, jamais pendant l'hydratation. | Ibra Le Jorgo | 31/12/2026 |
| `useMenuTap.ts` | Retient qu'on vient de toucher le menu : l'écran change alors sans glisser de côté. | Ibra Le Jorgo | 31/12/2026 |
| `useSavedOn.ts` | Jour du contenu gardé dans le téléphone, montré par le bandeau hors ligne ; vide : rien de gardé. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lots 1 (bases) et 2 (boutons, liens, SOS) du design system.
- **31/12/2026** : lot 3 (champs, choix, recherche, filtres), adapté de MetArt.
- **31/12/2026** : lot 4 (cartes, listes, badges, blocs d'une fiche) ; toutes les mesures nommées dans `measures.css`.
- **31/12/2026** : lot 5 (chargement, vide, erreur, hors ligne, messages, fenêtres), en partie repris de MetArt.
- **31/12/2026** : lot 6 (barre du bas, menu à gauche, en-tête, cadre des écrans).
- **31/12/2026** : lot 7 (tableaux, éditeur de blocs, traductions de l'admin).
- **31/12/2026** : ajustements pour les écrans du site (lot A).
- **31/12/2026** : lot B des écrans (urgences).
- **31/12/2026** : lot C des écrans (229 Citoyen, pompiers, transitions).
- **31/12/2026** : lot F (application installable, API Laravel, admin, mise en ligne).

## Décisions

L'état lié au navigateur (thème, type d'appareil) est lu après le montage, jamais pendant l'hydratation.
