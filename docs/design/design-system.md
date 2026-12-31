# Lafia : design system

Référence de toute interface de Lafia. Les valeurs exactes vivent dans le code (`packages/ui/app/tokens/color-tokens.ts`, `packages/ui/app/assets/css/measures.css`) et se voient sur `/design-system`. Ce document donne les règles.

## Principes

1. **Tout est composant.** Un écran assemble des `La*`, il ne dessine rien lui-même.
2. **Une couleur, un rôle.** Indigo : Lafia et l'action. Jaune : actif ou à toucher. Rouge vif : urgence et abus, rien d'autre. Vert : c'est fait.
3. **Jamais la couleur seule.** Un état change aussi de texte ou d'icône.
4. **Trois modes** : clair, sombre, plein soleil (fonds blancs, traits noirs de 2 px).
5. **Lisible par tous.** Contraste de 4,5 au moins pour un texte, 44 px au moins pour ce qui se touche, 13 px au moins pour un texte.

## Aucune valeur en dur

- **Couleurs** : `color-tokens.ts`. **Mesures** (espacements, tailles, traits, arrondis, textes) : `measures.css`. **Durées et seuils** : `behavior.ts`. **Textes** : `useUiTexts`, puis l'admin.
- La grille chiffrée de Tailwind est retirée : `h-14` ou `p-4` ne produit rien. `guards.test.ts` refuse tout chiffre, couleur ou texte écrit dans un composant.
- Seules exceptions : zéro, le nombre de colonnes, un partage égal, un quart de tour ou un retournement, et les points des dessins vectoriels.

## Espacements

Huit noms, jamais de chiffre dans un composant (un test le refuse). Les valeurs sont dans `measures.css` : en changer une aère toute l'application.

| Nom | Entre |
|---|---|
| `tight` 4 | Un titre et sa précision |
| `near` 12 | Icône et texte, libellé et champ, deux boutons |
| `item` 16 | Deux cartes, deux lignes |
| `inner` 20 | Marge intérieure d'un champ, d'une carte, d'un panneau |
| `stack` 28 | Deux champs, un titre et son contenu |
| `group` 40 | Deux petits ensembles |
| `gutter` 20, 32, 48 | Bord de l'écran : téléphone, tablette, ordinateur |
| `part` 56, 80 | Deux parties d'un écran : téléphone, ordinateur |

Ce qui va ensemble est proche ; ce qui change de sujet est au moins deux fois plus loin.

## Boutons

| Rôle | Usage |
|---|---|
| Principal | L'action attendue, une seule par écran |
| Fort | Installer, écouter, parler |
| Secondaire | Partager, copier, annuler |
| Discret | Action peu importante, fermer |
| Supprimer | Toujours suivi d'une confirmation ; rouge pâle, distinct de l'urgence |
| Urgence | SOS, appeler, signaler un abus |

- **États** : repos, survol, appui, focus, désactivé, chargement, réussi. L'échec affiche un message et « Réessayer ».
- **En attente**, le bouton garde sa taille et son texte ; un second appui ne fait rien.
- **Désactivé**, il dit pourquoi.
- **L'urgence** n'est jamais désactivée ni en attente.
- **SOS** : les numéros sortent au-dessus du bouton, qui ne bouge pas. Au téléphone on appelle, à l'ordinateur on copie.

## Champs et choix

- **Libellé** toujours visible, au-dessus du champ, avec l'aide juste en dessous de lui. Un champ est obligatoire par défaut ; on affiche « facultatif » sur les autres.
- **Erreur** : bord rouge, icône et phrase qui dit quoi faire. Sa place est réservée, rien ne bouge.
- **Quand ?** Une erreur de forme se montre en quittant le champ ; un oubli, seulement à l'envoi. Le curseur va alors au premier champ à corriger.
- **Téléphone** : 10 chiffres commençant par 01. Un ancien numéro à 8 chiffres est complété tout seul, et on le dit.
- **Recherche** : sans accents, tons ni lettres spéciales (« d » trouve « ɖ »).
- **Peu de réponses** (2 à 6) : `LaChoices`, toutes visibles, en cartes avec icône si possible. **Beaucoup** : `LaSelect`, avec recherche au-delà de 8.
- **Choisi** : jaune et coche pour un filtre ; bord doublé et pastille pour une réponse de formulaire.
- **Au téléphone**, listes et filtres s'ouvrent dans un panneau qui monte du bas.

## Cartes, listes et blocs d'une fiche

- **Carte ou ligne qui mène ailleurs** : toute la surface se touche, avec un seul lien lu. Les boutons posés dessus gardent leur action.
- **Repère** : une icône sur un tissu de la couleur du thème, ou une illustration pour un thème. On s'y retrouve sans lire.
- **Badge** : toujours un texte. Un horaire inconnu ne s'affiche pas.
- **Fiche** : `LaFacts`, `LaSteps`, `LaNote`, `LaDoDont`, `LaDisclosure`, `LaSource`. Ce sont les blocs que l'admin proposera.
- **Écoute** : l'étape lue passe en jaune et son titre est souligné.
- **Source** : une fiche non relue affiche « Pas encore vérifié ».

## Attente, vide, erreur, hors ligne

- **Chargement** (`LaLoading`) : dessine la place du contenu, qui arrive sans rien faire sauter. Il n'apparaît que si l'attente dure ; après 6 s, il dit que la connexion est lente.
- **Rien à montrer** (`LaEmpty`) : dit ce qui manque et quoi faire, jamais un simple « vide ».
- **Erreur** (`LaError`) : quatre situations (pas d'internet, introuvable, trop de monde, souci chez nous), sans code technique. « Réessayer » seulement si cela peut changer quelque chose.
- **Hors ligne** (`LaOfflineBar`) : bandeau tant que la connexion manque, avec la date des informations gardées, puis « Internet est revenu ».

## Messages et fenêtres

- **Message passager** (`useToast`) : une réussite part après 6 s, un message avec « Annuler » après 10 s, une erreur reste jusqu'à ce qu'on la ferme. Trois au plus, jamais deux fois le même.
- **Ce qui se rattrape** se fait tout de suite, avec « Annuler » dans le message. **Ce qui ne se rattrape pas** passe par `LaConfirm` : une question, une conséquence, un verbe.
- **Panneau** (`LaSheet`) : se ferme par la croix, un appui dehors, Échap, le bouton Retour du téléphone, ou en le tirant vers le bas par son en-tête.
- **Confirmation** : un appui dehors ne ferme pas. Si l'action rate, la fenêtre reste ouverte pour réessayer.

## Navigation

- **Cadre** (`LaShell`) : le menu, posé une fois pour tout le site. Il reste en place quand l'écran change.
- **Écran** (`LaPage`) : en-tête, contenu, colonne de côté, bandeau hors ligne. Un par page.
- **Mouvement** (`motion.css`) : au téléphone, on entre par la droite et on revient dans l'autre sens ; sur grand écran, fondu court. Le rond jaune du menu glisse. 260 ms au plus, rien si la personne a demandé moins de mouvement.
- **Menu** : quatre entrées, cinq au plus, choisies dans l'admin. Barre du bas sous 1024 px (`LaTabBar`), menu à gauche au-delà (`LaSideNav`).
- **Où suis-je ?** Un rond jaune au creux d'une encoche, et le nom en gras. Une fiche garde sa rubrique allumée ; toucher l'entrée allumée remonte en haut.
- **En-tête** (`LaHeader`) : bord à bord au téléphone, en carte sur grand écran. Une illustration posée dessus prend `on-brand` : son tissu indigo devient vert.
- **Retour** : l'écran d'avant dans Lafia, sinon la page parente ; jamais hors du site.

## Appeler

- **Danger immédiat** (`LaEmergencyPanel`) : panneau rouge, trois numéros, avec quand appeler.
- **Autres numéros** (`LaCallRow`, dans `LaList`) : même geste, sans le rouge. Un numéro à dix chiffres prend sa propre ligne. Un code USSD s'écrit dans le téléphone ; sur iPhone et sur ordinateur, il se copie.
- **Un appui appelle** au téléphone, et copie sur un ordinateur (`useDial`).

## Admin

Se voit sur `/design-admin`, à part du catalogue des visiteurs. Ses textes vivent dans `useAdminTexts`.

- **Tableau** (`LaTable`) : un vrai tableau à partir de 1024 px, une carte par ligne en dessous. Toute la ligne ouvre l'élément ; le choix de lignes tient d'une page à l'autre.
- **État** (`LaStatusBadge`) : manquant, brouillon, en relecture, validé, publié, à revoir. Toujours un mot et une icône, jamais la couleur seule.
- **Fiche** (`LaBlockEditor`) : huit blocs tout faits, qui sont les composants du site. L'aperçu utilise `LaBlockView`, le même que les visiteurs. Aucun HTML n'est lu.
- **Ordre** : par la poignée à la souris ou au doigt, par « Monter » et « Descendre » au clavier.
- **Publier** (`LaSaveBar`) : bloqué, avec la raison écrite, si la fiche est vide, incomplète, ou cite la loi sans source.
- **Traduction** (`LaTranslation`) : l'original à côté, les lettres absentes du clavier à toucher (`LaLetterBar`). Modifier une traduction la remet en brouillon.

## Avancement

| Lot | Contenu | État |
|---|---|---|
| 1 | Couleurs, police, formes, icônes, illustrations | Validé le 31/12/2026 |
| 2 | Boutons, boutons icônes, audio, liens, SOS | Validé le 31/12/2026 |
| 3 | Champs, recherche, choix, filtres | Validé le 31/12/2026 |
| 4 | Cartes, listes, badges, étapes d'une fiche | Validé le 31/12/2026 |
| 5 | Chargement, vide, erreur, hors ligne, messages, fenêtres | Validé le 31/12/2026 |
| 6 | Barre du bas, menu latéral, en-tête | Validé le 31/12/2026 |
| 7 | Admin : tableaux, éditeur de blocs, traductions | Validé le 31/12/2026 |
