# Lafia

Tes droits et les secours au Benin : un site qui s'installe comme une application, son admin et son API.

| Dossier | Role |
|---|---|
| `apps/web` | Site public |
| `apps/admin` | Admin de l'equipe |
| `apps/api` | API Laravel |
| `packages/ui` | Design system partage |
| `deploy` | Mise en ligne |
| `docs` | Notes et recherches |

## Lancer sur son ordinateur

Il faut Node 24, npm 11, PHP 8.3 et Composer.

```bash
npm install
cd apps/api && composer install && cp .env.example .env && php artisan key:generate
touch database/database.sqlite && php artisan migrate --seed && php artisan lafia:import
php artisan lafia:manager            # ton compte pour l'admin
php artisan serve --port=8010        # laisse cette fenetre ouverte
```

Puis, depuis la racine, dans deux autres fenetres :

```bash
NUXT_API_ORIGIN=http://localhost:8010 npm run dev:web    # http://localhost:3300
npm run dev:admin                                        # http://localhost:3400
```

Sans `NUXT_API_ORIGIN`, le site marche seul avec sa copie embarquee.

## Ancienne application et fichiers de contexte

Repo prive de contexte pour le projet Lafia (secours/protection civile, Benin).
Il contient aussi les fichiers de suivi du projet :
`TASKS.md`, `DECISIONS.md`, `PATTERNS.md`, `ERRORS.md`, `.claude/`.

Le code de l'ancienne application mobile vit dans 2 submodules :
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

## Travailler et pousser (workflow submodules)

Dans `lafia-app/` ou `lafia-api/`, tu commit/push normalement (`git add`,
`git commit`, `git push origin main`). Ça pousse directement vers
`lafia-mobile`/`lafia-server`, exactement comme avant les submodules.

Le piege : `lafia-meta` ne stocke qu'un **pointeur** (un SHA de commit) vers
chaque submodule — pas le code. Quand tu push dans `lafia-app`, ce pointeur
reste fige sur l'ancien commit tant que tu ne le mets pas a jour cote
`lafia-meta`. Donc apres un push dans `lafia-app`/`lafia-api`, il faut aussi :

```bash
cd Lafia          # racine, repo lafia-meta
git add lafia-app lafia-api
git commit -m "chore(meta): bump submodules"
git push
```

Si tu oublies cette etape, ce n'est pas grave — le code est bien sur
`lafia-mobile`/`lafia-server`. Sur une autre machine,
`git submodule update --remote --merge` (voir plus haut) va chercher le
dernier commit de chaque submodule independamment du pointeur fige.

## Avant de reprendre le travail

1. Lire `TASKS.md` (etat d'avancement, a jour a chaque fin de session)
2. Lire `DECISIONS.md` avant tout changement d'architecture
3. Lire `.claude/session-log.md` pour l'historique des sessions recentes
