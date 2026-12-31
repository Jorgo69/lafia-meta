#!/bin/sh
# @ Author: Ibra Le Jorgo
# @ Email: ibralejorgo@gmail.com
# @ Create Time: Jeudi 31 Décembre 2026 19:36
# @ Description: Lance l'API des parcours sur une base neuve, à part : la vraie base n'est jamais touchée.
set -e
cd "$(dirname "$0")/../../api"
export APP_ENV=local DB_CONNECTION=sqlite DB_DATABASE="$PWD/database/e2e.sqlite"
rm -f "$DB_DATABASE"
touch "$DB_DATABASE"
php artisan migrate --seed --force
php artisan lafia:import
php artisan db:seed --class='Tests\E2eSeeder' --force
cd public
# Deux processus : l'admin pose souvent deux questions à la fois
PHP_CLI_SERVER_WORKERS=2 exec php -S "127.0.0.1:${API_PORT:-8020}" ../vendor/laravel/framework/src/Illuminate/Foundation/resources/server.php
