#!/usr/bin/env bash
# Stop the local nginx started by run-local-nginx.sh

set -euo pipefail

PIDFILE="/tmp/basicmedical-nginx.pid"
if [ -f "$PIDFILE" ]; then
  PID="$(cat "$PIDFILE")"
  echo "Stopping nginx (pid $PID)"
  kill "$PID" 2>/dev/null || true
  rm -f "$PIDFILE"
else
  echo "No pidfile at $PIDFILE — nothing to stop."
fi
