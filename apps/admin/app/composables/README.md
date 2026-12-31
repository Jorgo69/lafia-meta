# Logique de l'admin

API, session, éditeur.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `useApi.ts` | Seule porte vers l'API : protège les envois, renvoie à la connexion quand la session est finie, traduit chaque refus. | Ibra Le Jorgo | 31/12/2026 |
| `useEntryEditor.ts` | Un élément en cours d'écriture : brouillon, enregistrement, publication, et les problèmes rendus par l'API, champ par champ. | Ibra Le Jorgo | 31/12/2026 |
| `useLeaveGuard.ts` | Demande avant de quitter un écran où quelque chose n'est pas enregistré. | Ibra Le Jorgo | 31/12/2026 |
| `useReferences.ts` | Éléments d'une autre nature, pour choisir ou nommer un lien (rubrique, réseau, numéro). | Ibra Le Jorgo | 31/12/2026 |
| `useResource.ts` | Charge une donnée de l'API pour un écran : attente, échec, nouvel essai. Toujours relue à l'ouverture : quelqu'un d'autre a pu la changer. | Ibra Le Jorgo | 31/12/2026 |
| `useSchema.ts` | Natures de contenu et leurs champs, décrits par l'API : un champ ajouté dans Laravel apparaît ici sans rien écrire. | Ibra Le Jorgo | 31/12/2026 |
| `useSession.ts` | Personne connectée et ce que son rôle permet. L'API contrôle toujours de son côté : ici, on évite seulement de montrer ce qui serait refusé. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lot F (application installable, API Laravel, admin, mise en ligne).
