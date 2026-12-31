#!/bin/sh
# @ Author: Ibra Le Jorgo
# @ Email: ibralejorgo@gmail.com
# @ Create Time: Jeudi 31 Décembre 2026 19:36
# @ Description: Prépare l'API avant chaque démarrage : la base existe et suit la dernière version.
set -e
[ -f "$DB_DATABASE" ] || touch "$DB_DATABASE"
php artisan config:cache
# Un seul conteneur change la base ; les autres attendent qu'il ait fini
if [ "${MIGRATE:-0}" = 1 ]; then
  php artisan migrate --force
  # Des réponses gardées par l'ancienne version n'auraient plus la bonne forme
  php artisan cache:clear
fi
exec "$@"
