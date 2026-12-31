# Valeurs nommées

Rôles, tailles et étapes. Jamais de chaîne écrite à la main dans un composant.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `ActionStatus.ts` | Étapes d'une action lancée par un bouton : repos, en attente, réussie, échouée. | Ibra Le Jorgo | 31/12/2026 |
| `AudioStatus.ts` | Étapes de la lecture d'un audio : à écouter, en chargement, en lecture, en pause. | Ibra Le Jorgo | 31/12/2026 |
| `BadgeTone.ts` | Sens d'un badge. Le texte et l'icône disent la même chose : jamais la couleur seule. | Ibra Le Jorgo | 31/12/2026 |
| `BlockKind.ts` | Blocs dont une fiche est faite. En ajouter un demande : son type (utils/blocks.ts), son formulaire (LaBlockForm) et son affichage (LaBlockView). | Ibra Le Jorgo | 31/12/2026 |
| `ButtonSize.ts` | Hauteur d'un bouton : 44 px dans une carte, 56 px d'habitude, 64 px pour l'urgence. | Ibra Le Jorgo | 31/12/2026 |
| `ButtonVariant.ts` | Rôle d'un bouton. Un seul bouton Primary par écran ; Emergency est réservé au SOS et aux abus. | Ibra Le Jorgo | 31/12/2026 |
| `ErrorKind.ts` | Pourquoi un écran ne s'affiche pas : règle le texte, l'image et ce que la personne peut faire. | Ibra Le Jorgo | 31/12/2026 |
| `IconSize.ts` | Taille d'une icône ; les mesures sont dans measures.css. | Ibra Le Jorgo | 31/12/2026 |
| `IllustrationName.ts` | Illustrations cousues disponibles. | Ibra Le Jorgo | 31/12/2026 |
| `InputKind.ts` | Nature d'un champ d'une ligne : règle le clavier du téléphone, le remplissage automatique et le contrôle. | Ibra Le Jorgo | 31/12/2026 |
| `LoadingKind.ts` | Forme du contenu attendu : la place est gardée, rien ne saute quand il arrive. | Ibra Le Jorgo | 31/12/2026 |
| `MessageTone.ts` | Sens d'un message : règle l'icône, la couleur et la façon de l'annoncer. | Ibra Le Jorgo | 31/12/2026 |
| `NoteKind.ts` | Nature d'un encadré dans une fiche : règle l'icône, la couleur et le titre par défaut. | Ibra Le Jorgo | 31/12/2026 |
| `ThemeMode.ts` | Choix de la personne (Automatique, Clair, Sombre, Plein soleil) et thème réellement appliqué. | Ibra Le Jorgo | 31/12/2026 |
| `Tint.ts` | Tissu de fond d'un thème (police, maison, travail…). Choisi dans l'admin, jamais par le composant. | Ibra Le Jorgo | 31/12/2026 |
| `WorkStatus.ts` | Où en est un contenu ou une traduction, de l'absence à la publication. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création, lots 1 (bases) et 2 (boutons, liens, SOS) du design system.
- **31/12/2026** : lot 3 (champs, choix, recherche, filtres), adapté de MetArt.
- **31/12/2026** : lot 4 (cartes, listes, badges, blocs d'une fiche) ; toutes les mesures nommées dans `measures.css`.
- **31/12/2026** : lot 5 (chargement, vide, erreur, hors ligne, messages, fenêtres), en partie repris de MetArt.
- **31/12/2026** : lot 6 (barre du bas, menu à gauche, en-tête, cadre des écrans).
- **31/12/2026** : lot 7 (tableaux, éditeur de blocs, traductions de l'admin).
- **31/12/2026** : ajustements pour les écrans du site (lot A).

## Décisions

Objets `as const` plutôt que `enum` TypeScript : rien à compiler, et lisibles par Node directement.
