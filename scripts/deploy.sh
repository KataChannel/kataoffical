#!/bin/bash

# Local git operations
git add .
git commit -m "update"
git push

# Remote server operations
ssh root@180.93.3.104 << 'EOF'
cd rausachfinal
git checkout .
git pull
docker compose -f 'docker-compose.yml' up -d --build
docker builder prune -af
EOF