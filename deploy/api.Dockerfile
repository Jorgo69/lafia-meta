# @ Author: Ibra Le Jorgo
# @ Email: ibralejorgo@gmail.com
# @ Create Time: Jeudi 31 Décembre 2026 19:36
# @ Description: Image de l'API Laravel, et de ses tâches du matin (même image, autre commande).
FROM composer:2 AS vendor
WORKDIR /app
COPY apps/api/composer.json apps/api/composer.lock ./
RUN composer install --no-dev --no-scripts --no-autoloader --prefer-dist --no-interaction
COPY apps/api ./
RUN composer dump-autoload --no-dev --optimize --no-scripts

FROM php:8.3-fpm
RUN docker-php-ext-install opcache && mv "$PHP_INI_DIR/php.ini-production" "$PHP_INI_DIR/php.ini"
# Le code ne change pas dans une image : inutile de le relire à chaque demande
RUN printf 'opcache.validate_timestamps=0\nexpose_php=0\n' > "$PHP_INI_DIR/conf.d/lafia.ini"
WORKDIR /app
COPY --from=vendor /app ./
COPY deploy/start-api.sh /usr/local/bin/start-api
RUN chmod +x /usr/local/bin/start-api && mkdir -p /data storage/framework/cache/data storage/framework/sessions storage/framework/views storage/logs bootstrap/cache && chown -R www-data:www-data /data storage bootstrap/cache
USER www-data
VOLUME /data
ENTRYPOINT ["start-api"]
CMD ["php-fpm"]
