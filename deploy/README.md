# Mise en ligne

Tout Lafia tient sur un seul petit serveur, avec Docker. Rien n'est encore en ligne : il faut un serveur et un nom de domaine.

```
Internet ── door (https) ─┬─ web    le site
                          └─ admin  l'admin
              door:8080 ──── api    jamais ouverte vers Internet
                             tasks  lois et sauvegarde, chaque matin
```

Si l'API ou la base tombe, le site continue avec sa dernière bonne réponse, puis avec la copie embarquée. Les numéros d'urgence restent là.

## Il faut

- Un serveur Linux avec Docker : 2 Go de mémoire et 20 Go de disque.
- Un nom de domaine : une adresse pour le site, une pour l'admin (par exemple `admin.` devant). Les deux pointent vers le serveur **avant** le premier lancement, sinon le https ne se fait pas.
- Les ports 80 et 443 ouverts.

## Première fois

Dans le dossier `deploy/` :

```bash
cp .env.example .env
# Écris SITE_DOMAIN et ADMIN_DOMAIN dans .env. Pour APP_KEY, copie ce que donne :
echo "base64:$(openssl rand -base64 32)"

# La base appartient à l'application (utilisateur 33 dans l'image)
mkdir -p data && sudo chown 33:33 data

docker compose up -d --build
docker compose exec api php artisan db:seed --force      # rôles de départ
docker compose exec api php artisan lafia:import         # contenus de départ
docker compose exec api php artisan lafia:manager        # ton compte
```

`db:seed` et `lafia:import` se lancent une seule fois : relancés plus tard, ils remettraient un rôle ou un contenu supprimé.

`APP_KEY` ne change plus jamais. Garde-la aussi ailleurs que sur le serveur.

## Avant chaque nouvelle version

1. Sur ton ordinateur, dans `apps/api` : `php artisan lafia:snapshot`. La copie de secours du site suit alors la base de cet ordinateur.
2. Sur le serveur : récupère le code, puis `docker compose build && docker compose up -d`. La base se met à jour toute seule.

## Sauvegardes

Chaque matin à 5 h 30 (heure du Bénin), une copie de la base va dans `data/sauvegardes/`. Les 14 dernières sont gardées. **Copie ce dossier hors du serveur** : une copie sur la même machine disparaît avec elle.

Copie à la demande : `docker compose exec api php artisan lafia:backup`.

Revenir à une copie :

```bash
docker compose stop api tasks
sudo rm -f data/lafia.sqlite-wal data/lafia.sqlite-shm
sudo cp data/sauvegardes/lafia-AAAA-MM-JJ-HHMMSS.sqlite data/lafia.sqlite
sudo chown 33:33 data/lafia.sqlite
docker compose start api tasks
```

## Vérifier

| Quoi | Comment |
|---|---|
| Tout tourne | `docker compose ps` |
| Une erreur | `docker compose logs api --tail 50` |
| La veille des lois | `docker compose exec api php artisan lafia:watch-laws` |
| Le site sans API | `docker compose stop api` : le site répond toujours ; puis `docker compose start api` |

## Fichiers

| Fichier | Rôle | Auteur | Date |
|---|---|---|---|
| `compose.yaml` | Tout Lafia sur un seul serveur : porte d'entrée, site, admin, API, tâches du matin. | Ibra Le Jorgo | 31/12/2026 |
| `Caddyfile` | Porte d'entrée : https tout seul, le site et l'admin dehors, l'API seulement dedans. | Ibra Le Jorgo | 31/12/2026 |
| `front.Dockerfile` | Images du site et de l'admin : une seule construction, deux petites images à la fin. | Ibra Le Jorgo | 31/12/2026 |
| `api.Dockerfile` | Image de l'API Laravel, et de ses tâches du matin (même image, autre commande). | Ibra Le Jorgo | 31/12/2026 |
| `start-api.sh` | Prépare l'API avant chaque démarrage : la base existe et suit la dernière version. | Ibra Le Jorgo | 31/12/2026 |
| `.env.example` | Réglages à remplir. | Ibra Le Jorgo | 31/12/2026 |

## Historique

- **31/12/2026** : création.

## Décisions

- SQLite : une seule équipe écrit, et le site garde les réponses une minute. Une base à part ajouterait une panne possible sans rien apporter. Le code marche aussi avec PostgreSQL ou MySQL.
- L'API n'a pas d'adresse publique : le site et l'admin sont ses deux seules portes.
