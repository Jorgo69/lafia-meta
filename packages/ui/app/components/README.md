# Composants La*

Les composants de Lafia. Les écrans n'utilisent que ceux-ci. Le dossier `ds/` contient le catalogue.

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `LaActionButton.vue` | Bouton qui mène une action jusqu'au bout : attente, réussite, ou échec avec un message et « Réessayer ». Désactivé, il dit pourquoi. | Ibra Le Jorgo | 31/12/2026 |
| `LaAnchor.vue` | Lien sans dessin : choisit la bonne balise selon l'adresse. Un site externe s'ouvre dans un nouvel onglet ; une adresse douteuse reste un simple texte. | Ibra Le Jorgo | 31/12/2026 |
| `LaAudioButton.vue` | Bouton rond pour écouter un texte. Montre l'étape (à écouter, charge, lecture, pause) et l'avancement autour. La lecture elle-même est menée par l'écran. | Ibra Le Jorgo | 31/12/2026 |
| `LaBadge.vue` | Petite étiquette d'état : vérifié, ouvert, à venir. Toujours un texte, avec une icône si elle aide. | Ibra Le Jorgo | 31/12/2026 |
| `LaBlockEditor.vue` | Éditeur d'une fiche : ses blocs dans l'ordre. On les tire par la poignée ou on les monte, on les copie, on les retire (avec « Annuler »), un seul ouvert à la fois. | Ibra Le Jorgo | 31/12/2026 |
| `LaBlockForm.vue` | Formulaire d'un bloc : montre les champs de sa nature, et rend un bloc neuf à chaque changement. | Ibra Le Jorgo | 31/12/2026 |
| `LaBlockView.vue` | Bloc tel que les visiteurs le voient. Sert à l'aperçu de l'admin et aux pages du site : ce qu'on voit est ce qui sortira. | Ibra Le Jorgo | 31/12/2026 |
| `LaButton.vue` | Bouton de Lafia. Dessine une étape (repos, attente, réussite, désactivé) ; le déroulé complet d'une action est dans LaActionButton. Avec `to`, c'est un lien qui a l'air d'un bouton. | Ibra Le Jorgo | 31/12/2026 |
| `LaCallRow.vue` | Ligne d'une liste de numéros : le service, quand l'appeler, et le numéro. Toute la ligne appelle, ou copie sur un ordinateur. | Ibra Le Jorgo | 31/12/2026 |
| `LaCard.vue` | Carte d'une fiche ou d'un lieu : repère, titre, précision, badges et actions. Avec une adresse, toute la carte se touche ; ses boutons restent à part. | Ibra Le Jorgo | 31/12/2026 |
| `LaCheckbox.vue` | Case à cocher : toute la ligne se touche. | Ibra Le Jorgo | 31/12/2026 |
| `LaChoices.vue` | Une réponse parmi quelques-unes, toutes visibles : lignes, ou cartes avec une grande icône pour se passer de la lecture. À poser dans un LaField groupé. | Ibra Le Jorgo | 31/12/2026 |
| `LaConfirm.vue` | Demande de confirmation avant ce qui ne se rattrape pas. Un appui à côté ne ferme pas : il faut choisir. L'action ratée laisse la fenêtre ouverte pour réessayer. | Ibra Le Jorgo | 31/12/2026 |
| `LaDisclosure.vue` | Partie qui se déplie : question fréquente, détail. Balise native : marche sans JavaScript, et la recherche du navigateur trouve le texte caché. | Ibra Le Jorgo | 31/12/2026 |
| `LaDoDont.vue` | Ce qu'il faut faire et ne pas faire, côte à côte sur grand écran. Coche et croix disent la même chose que la couleur. | Ibra Le Jorgo | 31/12/2026 |
| `LaEmergencyNumber.vue` | Ligne d'un numéro d'urgence. Au téléphone, un appui appelle tout de suite, même sans internet. À l'ordinateur, il copie le numéro. | Ibra Le Jorgo | 31/12/2026 |
| `LaEmergencyPanel.vue` | Panneau rouge avec les numéros d'urgence. Les numéros viennent toujours de l'application (l'admin), jamais du composant. | Ibra Le Jorgo | 31/12/2026 |
| `LaEmpty.vue` | Rien à montrer : dit ce qui manque et propose quoi faire, jamais un simple « vide ». | Ibra Le Jorgo | 31/12/2026 |
| `LaError.vue` | Un écran ou une partie n'a pas pu s'afficher : ce qui se passe en mots simples, puis « Réessayer » si cela peut changer quelque chose. Jamais de code technique. | Ibra Le Jorgo | 31/12/2026 |
| `LaFacts.vue` | Chiffres à retenir d'une fiche : délai, montant, durée. Le chiffre en grand, ce qu'il veut dire dessous. | Ibra Le Jorgo | 31/12/2026 |
| `LaField.vue` | Entoure un champ : libellé et aide au-dessus, erreur et compteur en dessous. La ligne de l'erreur est réservée : l'écart entre deux champs est toujours le même et rien ne bouge. | Ibra Le Jorgo | 31/12/2026 |
| `LaFilterChips.vue` | Filtres en pastilles : « Tous » en premier, puis chaque choix avec son nombre de résultats. Une pastille active porte une coche. | Ibra Le Jorgo | 31/12/2026 |
| `LaFilters.vue` | Groupe de filtres : à plat sur grand écran, derrière un bouton « Filtrer » au téléphone, qui dit combien sont actifs et combien de résultats restent. | Ibra Le Jorgo | 31/12/2026 |
| `LaForm.vue` | Formulaire : à l'envoi, chaque champ montre ce qui ne va pas et le premier reçoit le curseur. Rien ne part tant qu'il reste une erreur. | Ibra Le Jorgo | 31/12/2026 |
| `LaHeader.vue` | En-tête indigo d'un écran : nom de la rubrique ou flèche de retour, actions, grand titre avec son image cousue. Bord à bord au téléphone, en carte sur grand écran. | Ibra Le Jorgo | 31/12/2026 |
| `LaIcon.vue` | Icône par son nom, limitée à la liste de Lafia. Décorative : le nom de l'action est porté par le bouton ou le texte à côté. | Ibra Le Jorgo | 31/12/2026 |
| `LaIconButton.vue` | Bouton carré avec une icône seule. Le nom de l'action est obligatoire : il est lu par les lecteurs d'écran et affiché au survol. | Ibra Le Jorgo | 31/12/2026 |
| `LaIconTile.vue` | Icône sur un carré de tissu : repère d'une carte ou d'une ligne, pour s'y retrouver sans lire. | Ibra Le Jorgo | 31/12/2026 |
| `LaIllustration.vue` | Illustrations cousues : formes de tissu bordées d'un fil. Décoratives, le texte à côté dit la même chose. | Ibra Le Jorgo | 31/12/2026 |
| `LaInput.vue` | Champ d'une ligne : texte, e-mail, adresse web, mot de passe ou chiffres. Règle le bon clavier, contrôle la saisie, s'efface d'un appui. | Ibra Le Jorgo | 31/12/2026 |
| `LaItemsEditor.vue` | Petite liste à remplir dans un bloc (étapes, chiffres, à faire) : ajouter, retirer, changer l'ordre. | Ibra Le Jorgo | 31/12/2026 |
| `LaLanguageButton.vue` | Choix de la langue, dans l'en-tête : montre la langue en cours, ouvre la liste. Les langues viennent de l'admin. | Ibra Le Jorgo | 31/12/2026 |
| `LaLetterBar.vue` | Lettres et tons absents du clavier (ɖ, ɔ, ɛ, accents du fon et du yoruba) : un appui les écrit là où est le curseur. Entoure le champ à remplir. | Ibra Le Jorgo | 31/12/2026 |
| `LaLink.vue` | Lien dans un texte, toujours souligné. Un site externe s'ouvre dans un nouvel onglet et le dit. Toute adresse douteuse (javascript:, data:) reste un simple texte. | Ibra Le Jorgo | 31/12/2026 |
| `LaList.vue` | Liste de lignes (LaRow) dans un même cadre, séparées par un trait. | Ibra Le Jorgo | 31/12/2026 |
| `LaLoading.vue` | Chargement d'une liste, de cartes ou d'une fiche : dessine la place du contenu, qui arrive sans rien faire sauter. N'apparaît que s'il dure ; au-delà, il dit que la connexion est lente. | Ibra Le Jorgo | 31/12/2026 |
| `LaMessage.vue` | Message court : réussite, à savoir, attention, erreur. Icône et texte disent la même chose que la couleur. Sert sous un bouton, en bandeau et dans LaToaster. | Ibra Le Jorgo | 31/12/2026 |
| `LaNote.vue` | Encadré d'une fiche : ce que dit la loi, bon à savoir, attention, danger. Titre et icône suivent la nature. | Ibra Le Jorgo | 31/12/2026 |
| `LaOfflineBar.vue` | Bandeau « Pas d'internet » : reste tant que la connexion manque, puis dit un instant qu'elle est revenue. À poser une fois, en haut de l'écran. | Ibra Le Jorgo | 31/12/2026 |
| `LaOptionList.vue` | Liste d'options, avec recherche quand elle est longue. Utilisée par LaSelect, dans un panneau au téléphone ou sous le champ sur grand écran. | Ibra Le Jorgo | 31/12/2026 |
| `LaPagination.vue` | Pages d'un tableau : où l'on est, combien il en reste, avancer et reculer. | Ibra Le Jorgo | 31/12/2026 |
| `LaPhoneField.vue` | Numéro béninois : écrit par paires, +229 déjà posé, ancien numéro à 8 chiffres complété avec 01. Rend le numéro complet (« +2290197123456 ») ou vide. | Ibra Le Jorgo | 31/12/2026 |
| `LaPlaceCard.vue` | Carte d'un lieu de l'annuaire (pharmacie, commissariat, hôpital) : ouvert ou fermé, distance, appeler, y aller. | Ibra Le Jorgo | 31/12/2026 |
| `LaProgress.vue` | Avancement : une barre et le compte écrit (« 42 sur 60 »). | Ibra Le Jorgo | 31/12/2026 |
| `LaRow.vue` | Ligne d'une LaList : repère, titre, précision, puis un badge ou une valeur. Avec une adresse, toute la ligne se touche et porte une flèche. | Ibra Le Jorgo | 31/12/2026 |
| `LaSaveBar.vue` | Barre d'enregistrement, collée en bas de l'éditeur : dit ce qui n'est pas enregistré, et pourquoi on ne peut pas encore publier. | Ibra Le Jorgo | 31/12/2026 |
| `LaSearch.vue` | Grande recherche de l'accueil : écrire ou parler, avec des propositions pendant la frappe, sans se soucier des accents. L'écoute de la voix est menée par l'écran. | Ibra Le Jorgo | 31/12/2026 |
| `LaSegmented.vue` | Choix court entre deux à quatre options, appliqué tout de suite (affichage, langue). Flèches du clavier acceptées. | Ibra Le Jorgo | 31/12/2026 |
| `LaSelect.vue` | Choix dans une liste : panneau plein pouce au téléphone, liste sous le champ sur grand écran. | Ibra Le Jorgo | 31/12/2026 |
| `LaSelectTrigger.vue` | Bouton de LaSelect : ressemble à un champ, montre le choix fait. Lu avec le libellé du champ puis sa valeur. | Ibra Le Jorgo | 31/12/2026 |
| `LaSheet.vue` | Panneau : monte du bas au téléphone, se place au centre au-delà. Titre lu ; Échap, un appui dehors, le bouton Retour ou un glissement vers le bas ferme ; le curseur revient d'où il vient. | Ibra Le Jorgo | 31/12/2026 |
| `LaShell.vue` | Cadre de tous les écrans : en-tête, contenu, barre du bas au téléphone ou menu à gauche sur grand écran, bandeau hors ligne et messages. | Ibra Le Jorgo | 31/12/2026 |
| `LaSideNav.vue` | Menu de gauche, sur grand écran : mêmes entrées que la barre du bas, même rond jaune au creux d'une encoche. | Ibra Le Jorgo | 31/12/2026 |
| `LaSkeleton.vue` | Morceau d'un contenu qui arrive : une ligne de texte, ou un bloc dont l'appelant donne la taille. Muet : LaLoading annonce le chargement. | Ibra Le Jorgo | 31/12/2026 |
| `LaSkipLink.vue` | « Aller au contenu » : premier arrêt au clavier, invisible sinon. Évite de traverser le menu à chaque page. | Ibra Le Jorgo | 31/12/2026 |
| `LaSosButton.vue` | Panneau SOS à huit côtés. Ouvre et ferme les numéros d'urgence, que l'écran place au-dessus pour que le bouton ne bouge pas sous le doigt. | Ibra Le Jorgo | 31/12/2026 |
| `LaSource.vue` | D'où vient l'information : texte officiel, date de vérification, lien. Au bas de chaque fiche de droit. | Ibra Le Jorgo | 31/12/2026 |
| `LaState.vue` | Écran sans contenu : image cousue, titre, phrase, actions. Dessin commun de LaEmpty et LaError. | Ibra Le Jorgo | 31/12/2026 |
| `LaStatusBadge.vue` | Où en est un contenu ou une traduction : même mot, même icône et même couleur dans tout l'admin. | Ibra Le Jorgo | 31/12/2026 |
| `LaSteps.vue` | Étapes d'une fiche, dans l'ordre. Pendant l'écoute, l'étape lue est mise en avant. | Ibra Le Jorgo | 31/12/2026 |
| `LaSwitch.vue` | Interrupteur : un réglage appliqué tout de suite. Allumé, le bouton change de côté, de couleur et porte une coche. | Ibra Le Jorgo | 31/12/2026 |
| `LaTabBar.vue` | Barre du bas, au téléphone : quatre entrées, cinq au plus. La page affichée sort dans un rond jaune, au creux d'une encoche ; son nom est en gras. | Ibra Le Jorgo | 31/12/2026 |
| `LaTable.vue` | Tableau de l'admin : tri, choix de lignes, chargement, rien à montrer. Au téléphone, chaque ligne devient une carte, jamais un tableau qui défile de côté. | Ibra Le Jorgo | 31/12/2026 |
| `LaTextarea.vue` | Texte long : grandit avec ce qui est écrit, puis défile. Avec un maximum, le compteur s'affiche dès la première lettre. | Ibra Le Jorgo | 31/12/2026 |
| `LaThemeSwitcher.vue` | Choix de l'affichage : automatique, clair, sombre ou plein soleil. Flèches du clavier acceptées ; appliqué tout de suite et gardé sur l'appareil. | Ibra Le Jorgo | 31/12/2026 |
| `LaToaster.vue` | Affiche les messages de useToast : en bas au téléphone, dans le coin sur grand écran. Annoncés aux lecteurs d'écran, fermés d'un glissement. À poser une seule fois, à la racine. | Ibra Le Jorgo | 31/12/2026 |
| `LaToggleButton.vue` | Bouton à deux positions (Garder, Gardée) : le texte, l'icône et la couleur changent ensemble, jamais la couleur seule. | Ibra Le Jorgo | 31/12/2026 |
| `LaTopicCard.vue` | Carte d'un thème (police, maison, travail) : grande image cousue, pour choisir sans lire. | Ibra Le Jorgo | 31/12/2026 |
| `LaTranslation.vue` | Un texte à traduire : l'original d'un côté, la traduction de l'autre, son état et sa validation. Dit quand l'original a changé. | Ibra Le Jorgo | 31/12/2026 |
| `LaPage.vue` | Un écran, posé dans LaShell : en-tête, panneau à côté ou dessous, puis le contenu. C'est lui qui change ; le menu reste. | Ibra Le Jorgo | 31/12/2026 |
| `LaOriginal.vue` | Texte d'origine posé sous une traduction pas encore relue : la personne compare et repère une erreur. | Ibra Le Jorgo | 31/12/2026 |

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
- **31/12/2026** : sept langues et aide des visiteurs.

## Décisions

- `LaButton` dessine une étape ; `LaActionButton` mène l'action jusqu'au bout.
- L'urgence n'est jamais désactivée ni en attente.
- `aria-disabled` plutôt que `disabled` : le bouton et sa raison restent lus par les lecteurs d'écran.
- Le dessin des champs, lignes et pastilles vit dans `utils/field-class.ts`, comme celui des boutons dans `button-class.ts`.
- Un champ est obligatoire par défaut ; c'est « facultatif » qui s'affiche.
- Un champ traversé sans rien écrire ne se plaint pas : l'oubli se dit à l'envoi.
- `LaSelect` : panneau au téléphone, liste sous le champ dès 1024 px.
- `LaSheet` et `LaConfirm` se ferment avec le bouton Retour (`useBackClose`). `LaSheet` se tire aussi vers le bas, par son en-tête seulement : son contenu, lui, défile.
- Ce qui se rattrape propose « Annuler » dans un message ; seul ce qui ne se rattrape pas passe par `LaConfirm`.
- Un message d'erreur reste jusqu'à ce qu'on le ferme.
- `LaLoading` n'apparaît qu'après un court délai, pour ne pas clignoter.
- `LaCard`, `LaTopicCard` et `LaRow` : un seul lien, étiré sur toute la surface ; les boutons posés dessus restent à part.
- `LaPlaceCard` : horaire inconnu, rien ne s'affiche. `LaSource` : fiche non relue, elle le dit.
- Aucun texte ni aucune mesure dans un composant (tests dans `test/guards.test.ts`).
- `LaTabBar` et `LaSideNav` existent tous deux dans la page ; le CSS montre le bon, rien ne saute au chargement.
- `LaToaster` est posé par `app.vue`, `LaOfflineBar` et `LaSkipLink` par `LaShell` : un écran ne les ajoute pas.
