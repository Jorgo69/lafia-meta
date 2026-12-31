# Aider Lafia

Lafia donne aux gens du Bénin leurs droits et les numéros de secours, dans leur langue. Tout le monde peut aider, même sans savoir coder.

## Sans coder

- **Traduire ou confirmer une traduction** : sur le site, Plus, « Aider Lafia ». Il n'y a pas de compte.
- **Signaler une erreur** : le lien en bas de chaque page.
- **Relire** : il nous faut des juristes, des soignants et des personnes qui parlent fɔngbè, yorùbá, dendi, baatɔnum, arabe ou anglais. Ouvre une *issue* pour te présenter.

Ne mets jamais dans une *issue* le nom, le numéro ou l'histoire d'une personne : tout le monde peut la lire.

## Ce qui se publie, et comment

| Contenu | Qui décide |
|---|---|
| Titres et menus, sans aucun chiffre | Trois personnes d'accord suffisent, l'équipe peut retirer |
| Numéros, gestes, conseils, fiches de droits | Toujours l'équipe, avec une source officielle |

## Avec du code

1. Suis « Lancer sur son ordinateur » dans le [README](README.md).
2. Pars de `dev`, dans une branche à toi, puis ouvre une *pull request* vers `dev`.
3. Un message de commit dit ce qui change : `feat(web): …`, `fix(api): …`.

Avant d'envoyer :

```bash
cd apps/api && vendor/bin/pint && php artisan test
npm test -w @lafia/ui && npm test -w @lafia/web && npm test -w @lafia/admin
npm run typecheck -w @lafia/web && npm run typecheck -w @lafia/admin
```

Règles de la maison, contrôlées par les tests :

- Les écrans n'utilisent que les composants `La*` de `packages/ui`, sans couleur ni taille écrite à la main.
- Aucun texte dans un écran : il va dans `useWebTexts.ts` (site) ou `screen-texts.ts` (admin).
- L'écran se retourne en arabe : `ms-`, `pe-`, `start-`, jamais `left` ni `right`.
- 300 lignes au plus par fichier, un README à jour dans chaque dossier.
- Le site doit marcher sur un petit téléphone, sans réseau, et sans suivre personne.

Les choix déjà faits, et leurs raisons, sont dans [DECISIONS.md](DECISIONS.md).

## Une faille de sécurité

N'ouvre pas d'*issue*. Utilise « Report a vulnerability », dans l'onglet Security du dépôt.

## Licence

Lafia est sous [AGPL-3.0](LICENSE) : tu peux le reprendre et le modifier, à condition de publier tes changements sous la même licence, même si tu ne fais que le mettre en ligne. En contribuant, tu acceptes cette licence.
