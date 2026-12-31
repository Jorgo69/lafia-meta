# Outils

Écrivent les fichiers que l'API relit : contrat et textes d'origine.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `build-contract.ts` | Tire des types TypeScript le contrat OpenAPI de l'API (npm run generate:contract). Laravel est testé dessus : une réponse qui s'en écarte fait échouer ses tests. | Ibra Le Jorgo | 31/12/2026 |
| `build-texts.ts` | Copie les textes d'origine du site et des composants vers l'API (npm run generate:texts) : l'admin peut alors les changer et les traduire un par un. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lot F (application installable, API Laravel, admin, mise en ligne).
