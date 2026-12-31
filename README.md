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

## Aider

Traduire, corriger, relire ou coder : voir [CONTRIBUTING.md](CONTRIBUTING.md).

## Suivi

`TASKS.md` dit ou on en est, `DECISIONS.md` pourquoi, `ERRORS.md` et `PATTERNS.md` servent a ne pas refaire les memes erreurs.

## Ancienne application

L'application mobile du debut n'est plus developpee. Son code reste lisible dans deux sous-modules, inutiles pour lancer le site :
`lafia-app` ([lafia-mobile](https://github.com/Jorgo69/lafia-mobile)) et `lafia-api` ([lafia-server](https://github.com/Jorgo69/lafia-server)). Pour les recuperer : `git submodule update --init`.

## Licence

[AGPL-3.0](LICENSE).
