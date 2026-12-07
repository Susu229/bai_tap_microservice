FROM php:8.3-fpm

RUN apt-get update && apt-get install -y \
    nginx zip unzip curl git libonig-dev libxml2-dev \
    && docker-php-ext-install pdo pdo_mysql mbstring xml \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html
RUN composer create-project laravel/laravel . --no-interaction

COPY nginx.conf /etc/nginx/sites-available/default
COPY api_routes.php /tmp/api_routes.php

RUN cat /tmp/api_routes.php >> /var/www/html/routes/api.php \
    && chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache

CMD service php8.3-fpm start || service php-fpm start; \
    php artisan config:clear && \
    nginx -g "daemon off;"
