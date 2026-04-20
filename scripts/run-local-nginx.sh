#!/usr/bin/env bash
# Run a local nginx that proxies to the Next.js dev server on :3000
# Useful for testing edge routing rules locally before deploying the Worker.

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
NGINX_CONF="$ROOT_DIR/infra/nginx/local.nginx.conf"

if ! command -v nginx >/dev/null 2>&1; then
  echo "nginx not found. Install with: brew install nginx (mac) / apt install nginx (linux)"
  exit 1
fi

echo "Starting nginx with $NGINX_CONF"
echo "  Listening on http://127.0.0.1:8080"
echo "  Proxying to  http://127.0.0.1:3000"
echo ""
echo "  (Make sure 'pnpm dev' is running in web/)"
echo ""

nginx -p "$ROOT_DIR/infra/nginx" -c "$NGINX_CONF"
