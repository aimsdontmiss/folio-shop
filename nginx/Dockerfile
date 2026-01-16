FROM nginx:alpine

# Install Certbot and other necessary packages
RUN apk add --no-cache certbot curl bash openssl

# Ensure the /var/www/certbot directory exists and has correct permissions
RUN mkdir -p /var/www/certbot /var/www/react /django/static /django/media \
    && chown -R nginx:nginx /var/www/certbot /var/www/react /django/static /django/media \
    && chmod -R 755 /var/www/certbot /var/www/react /django/static /django/media

# Generate DH parameters (2048 bits)
#RUN openssl dhparam -out /etc/ssl/certs/dhparams.pem 2048 \
#    && chmod 600 /etc/ssl/certs/dhparams.pem

RUN openssl dhparam -out /etc/ssl/certs/dhparams.pem 2048 \
    && chmod 640 /etc/ssl/certs/dhparams.pem \
    && chown root:nginx /etc/ssl/certs/dhparams.pem

# Copy your custom entrypoint script to /usr/local/bin/
COPY docker-entrypoint.sh /usr/local/bin/

# Copy Nginx configuration files
COPY nginx-setup.conf /etc/nginx/conf.d/default.conf

# Ensure the entrypoint script is executable
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

# Expose ports (optional as defined in docker-compose)
EXPOSE 80 443

# Set the entrypoint
ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]


