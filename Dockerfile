FROM php:8.2-apache

# Habilitar el módulo rewrite de Apache (muy útil para URL amigables)
RUN a2enmod rewrite

# Actualizar e instalar dependencias básicas (opcional, puedes agregar más si tu proyecto lo requiere luego)
RUN apt-get update && apt-get install -y \
    libzip-dev \
    zip \
    unzip \
    && docker-php-ext-install zip

# Setear el directorio de trabajo
WORKDIR /var/www/html
