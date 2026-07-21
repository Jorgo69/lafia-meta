# Lafia — meta

Repo prive de contexte pour le projet Lafia (secours/protection civile, Benin).
Contient uniquement les fichiers de suivi/contexte Claude Code : `CLAUDE.md`,
`TASKS.md`, `DECISIONS.md`, `PATTERNS.md`, `ERRORS.md`, `.claude/`.

Le code applicatif vit dans 2 submodules :
- `lafia-app` → [Jorgo69/lafia-mobile](https://github.com/Jorgo69/lafia-mobile) (Laravel + NativePHP, mobile/desktop)
- `lafia-api` → [Jorgo69/lafia-server](https://github.com/Jorgo69/lafia-server) (Laravel, backend communautaire)

## Cloner (avec le code)

Un `git clone` simple ne recupere QUE les fichiers de ce repo — `lafia-app/`
et `lafia-api/` resteront des dossiers vides sans l'une des 2 commandes
ci-dessous.

```bash
git clone --recurse-submodules git@github.com:Jorgo69/lafia-meta.git Lafia
cd Lafia
```

Si deja clone sans `--recurse-submodules` :

```bash
git submodule update --init --recursive
```

## Recuperer les derniers changements

```bash
git pull                              # fichiers meta (TASKS.md, etc.)
git submodule update --remote --merge # dernier commit de lafia-app/lafia-api
```

## Avant de reprendre le travail

1. Lire `TASKS.md` (etat d'avancement, a jour a chaque fin de session)
2. Lire `DECISIONS.md` avant tout changement d'architecture
3. Lire `.claude/session-log.md` pour l'historique des sessions recentes
