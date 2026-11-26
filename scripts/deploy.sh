#!/usr/bin/env bash
set -euo pipefail

SERVER_HOST="${SERVER_HOST:-24.233.2.106}"
SERVER_PORT="${SERVER_PORT:-13608}"
SERVER_USER="${SERVER_USER:-root}"
REMOTE_DIR="${REMOTE_DIR:-/var/www/mathai-love}"
REMOTE_BUILD_DIR="${REMOTE_BUILD_DIR:-/opt/mathai-love-src}"
REMOTE_NGINX_BACKUP_DIR="${REMOTE_NGINX_BACKUP_DIR:-/root/nginx-site-backups}"
REMOTE_NGINX_SITE="${REMOTE_NGINX_SITE:-/etc/nginx/sites-enabled/mathai.tech}"
REMOTE_NGINX_CONF="${REMOTE_NGINX_CONF:-/tmp/mathai.tech.remote.conf}"
DOMAIN="${DOMAIN:-mathai.tech}"

SSH_OPTS=(
  -p "$SERVER_PORT"
  -o StrictHostKeyChecking=accept-new
)

RSYNC_RSH="ssh -p $SERVER_PORT -o StrictHostKeyChecking=accept-new"

echo "==> Creating remote build directory: $REMOTE_BUILD_DIR"
ssh "${SSH_OPTS[@]}" "$SERVER_USER@$SERVER_HOST" "mkdir -p '$REMOTE_BUILD_DIR'"

echo "==> Uploading source to $SERVER_USER@$SERVER_HOST:$REMOTE_BUILD_DIR"
rsync -az --delete -e "$RSYNC_RSH" \
  --exclude='.git/' \
  --exclude='node_modules/' \
  --exclude='dist/' \
  --exclude='photos-original/' \
  --exclude='*.tsbuildinfo' \
  --exclude='.DS_Store' \
  ./ "$SERVER_USER@$SERVER_HOST:$REMOTE_BUILD_DIR/"

echo "==> Building site on remote server"
ssh "${SSH_OPTS[@]}" "$SERVER_USER@$SERVER_HOST" "
  set -e
  cd '$REMOTE_BUILD_DIR'
  npm ci
  npm run build
  mkdir -p '$REMOTE_DIR'
  rsync -az --delete dist/ '$REMOTE_DIR/'
"

echo "==> Uploading Nginx config"
scp -P "$SERVER_PORT" -o StrictHostKeyChecking=accept-new \
  deploy/mathai.tech.remote.conf \
  "$SERVER_USER@$SERVER_HOST:$REMOTE_NGINX_CONF"

echo "==> Installing Nginx config and reloading"
ssh "${SSH_OPTS[@]}" "$SERVER_USER@$SERVER_HOST" "
  set -e
  mkdir -p '$REMOTE_NGINX_BACKUP_DIR'
  if [ -f '$REMOTE_NGINX_SITE' ]; then
    cp '$REMOTE_NGINX_SITE' '$REMOTE_NGINX_BACKUP_DIR/mathai.tech.bak-'\"\$(date +%Y%m%d%H%M%S)\"
  fi
  cp '$REMOTE_NGINX_CONF' '$REMOTE_NGINX_SITE'
  nginx -t
  systemctl reload nginx
"

echo "==> Verifying public endpoints"
curl -fsSI --connect-timeout 10 "https://$DOMAIN/love.html" >/dev/null
curl -fsSI --connect-timeout 10 "https://$DOMAIN/photos/optimized/beihai/cover-900.webp" >/dev/null
curl -fsSI --connect-timeout 10 "https://$DOMAIN/photos/optimized/beihai/cartoon-we-900.webp" >/dev/null
curl -fsSI --connect-timeout 10 "https://$DOMAIN/photos/optimized/couple-cutout-900.webp" >/dev/null

cat <<EOF
==> Deploy complete
Site: https://$DOMAIN/love.html
Remote files: $SERVER_USER@$SERVER_HOST:$REMOTE_DIR
Nginx site: $REMOTE_NGINX_SITE
EOF
