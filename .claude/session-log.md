# Session log — continuite multi-machine

## 2026-07-21 — Mise en place sync meta Linux <-> Mac (boulot)

Contexte : le dossier racine `Lafia/` n'a jamais ete un repo git. Seuls
`lafia-app/` (Jorgo69/lafia-mobile) et `lafia-api/` (Jorgo69/lafia-server)
sont versionnes separement. Les fichiers CLAUDE.md, TASKS.md, DECISIONS.md,
PATTERNS.md, ERRORS.md, .claude/, Studio.md, ARCHITECTURE-COMMUNAUTAIRE.md
n'etaient donc jamais pousses nulle part.

Decision : creation d'un 3e repo git prive `Jorgo69/lafia-meta` a la racine
de `Lafia/`, qui versionne uniquement ces fichiers de contexte (lafia-app/
et lafia-api/ sont exclus via .gitignore, ce sont deja des repos a part).

But : pouvoir faire `git pull` sur les 3 repos (lafia-meta, lafia-app,
lafia-api) depuis n'importe quelle machine (Mac boulot inclus) et retrouver
tout le contexte Claude Code (TASKS.md, DECISIONS.md, etc.) a jour.

### Etat des sous-projets a cette date
- lafia-app : changements NON committes en cours (voir `git status` dans le
  repo) — LanguageSwitcher, Settings, Welcome, app.blade.php, tailwind.config.js,
  + nouveau dossier lang/ar/. A committer/pousser avant de changer de machine
  si on veut les retrouver sur le Mac.
- lafia-api : changements NON committes en cours — module Community
  (votes sur propositions : SubmitVoteCommand/Handler, ProposalVote model,
  migrations geo + proposal_votes, GetNearbyProposalsQuery/Handler). Idem,
  a committer/pousser avant de changer de machine.

### Setup Mac (a faire une fois la-bas)
Depuis le 2026-07-21, lafia-app et lafia-api sont montes en **submodules
git** dans lafia-meta (voir README.md a la racine pour les commandes
detaillees) :
```bash
git clone --recurse-submodules git@github.com:Jorgo69/lafia-meta.git Lafia
```
Puis lire TASKS.md (etat d'avancement) et ce fichier avant de reprendre.
