# Règles partagées

Ce que le serveur et les écrans utilisent tous les deux.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `site-fallback.ts` | Réglages embarqués dans le site. Si l'API ne répond pas, le menu et les numéros d'urgence restent là. | Ibra Le Jorgo | 31/12/2026 |
| `kept-guides.ts` | Fiches gardées : lire et écrire la liste, sans jamais planter sur un contenu abîmé. | Ibra Le Jorgo | 31/12/2026 |
| `app-icons.ts` | Icônes de l'application : tailles servies, connues du manifeste et des pages. | Ibra Le Jorgo | 31/12/2026 |
| `color-styles.ts` | Couleurs changées dans l'admin, écrites en variables CSS par-dessus celles du design system. | Ibra Le Jorgo | 31/12/2026 |
| `saved-header.ts` | Marque une réponse venue de la copie de secours : le téléphone garde alors la sienne, souvent plus récente. | Ibra Le Jorgo | 31/12/2026 |
| `wrap-title.ts` | Coupe un titre en lignes pour l'image de partage : un dessin ne sait pas aller à la ligne. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lot A des écrans (socle et accueil).
- **31/12/2026** : lot B des écrans (urgences).
- **31/12/2026** : lot C des écrans (229 Citoyen, pompiers, transitions).
- **31/12/2026** : lot E des écrans (Plus, fiches gardées, information).
- **31/12/2026** : lot F (application installable, API Laravel, admin, mise en ligne).

## Décisions

- Les numéros d'urgence sont embarqués (`../data/site.json`) : ils ne dépendent d'aucune réponse.
