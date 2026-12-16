server {
    listen 80;
    listen [::]:80;
    server_name baogia.rausachtrangia.com;

    location /.well-known/acme-challenge/ {
        root /var/www/html;
        try_files $uri $uri/ =404;
    }

    location / {
        return 301 https://$host$request_uri;
    }
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name baogia.rausachtrangia.com;

    # SSL configuration (Let's Encrypt)
    ssl_certificate /etc/letsencrypt/live/baogia.rausachtrangia.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/baogia.rausachtrangia.com/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

    # Upload size limit
    client_max_body_size 100M;

    # Reverse proxy to Next.js app (tg-baogia container on port 53500)
    location / {
        proxy_pass http://127.0.0.1:53500;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Host $host;
        proxy_set_header X-Forwarded-Port $server_port;
        proxy_read_timeout 300s;
        proxy_send_timeout 300s;
        proxy_connect_timeout 60s;
        proxy_buffering off;
    }
}
