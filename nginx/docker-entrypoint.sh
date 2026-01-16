#!/bin/bash

set -e

# Start Nginx in the foreground
start_nginx() {
    echo "Starting Nginx..."
    nginx -g 'daemon off;'
}

# Obtain initial SSL certificates using Certbot
obtain_certificates() {
    echo "Checking if certificates exist..."
    if [ -d "/etc/letsencrypt/live/reedtodigest.com" ]; then
        echo "Certificates already exist, skipping obtaining new certificates."
    else
        echo "Certificates do not exist. Obtaining new SSL certificates..."
        if certbot certonly --webroot -w /var/www/certbot --non-interactive --agree-tos --email ahmed-duale@hotmail.ca -d reedtodigest.com -d www.reedtodigest.com --debug-challenge; then
            echo "Certificates obtained successfully."
        else
            echo "Failed to obtain certificates." >&2
            exit 1
        fi
    fi
}

# Start Nginx
start_nginx &

# Wait for Nginx to start up
sleep 5 # Wait a few seconds to ensure Nginx is running

# Obtain SSL certificates
if ! obtain_certificates; then
    echo "Error: Initial certificate acquisition failed. Exiting."
    exit 1
fi

# Renew certificates periodically
while true; do
    echo "Renewing certificates..."
    if ! certbot renew --quiet --webroot -w /var/www/certbot; then
        echo "Error: Failed to renew certificates." >&2
    else
        echo "Certificates renewed successfully."
    fi
    sleep 12h # Adjust this interval as needed
done

