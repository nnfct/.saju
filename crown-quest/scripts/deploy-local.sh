#!/usr/bin/env bash
set -euo pipefail

PORT="${1:-4173}"
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PID_FILE="$ROOT_DIR/.server.pid"
LOG_FILE="$ROOT_DIR/.server.log"

if [[ -f "$PID_FILE" ]]; then
  OLD_PID="$(cat "$PID_FILE")"
  if kill -0 "$OLD_PID" 2>/dev/null; then
    echo "Already running: http://localhost:$PORT (PID: $OLD_PID)"
    exit 0
  fi
  rm -f "$PID_FILE"
fi

if command -v setsid >/dev/null 2>&1; then
  nohup setsid python3 -m http.server "$PORT" --directory "$ROOT_DIR" </dev/null >"$LOG_FILE" 2>&1 &
else
  nohup python3 -m http.server "$PORT" --directory "$ROOT_DIR" </dev/null >"$LOG_FILE" 2>&1 &
fi
NEW_PID="$!"
echo "$NEW_PID" >"$PID_FILE"
sleep 0.3

if ! kill -0 "$NEW_PID" 2>/dev/null; then
  echo "Failed to start local deploy server. Check $LOG_FILE"
  exit 1
fi

echo "Deployed locally."
echo "URL: http://localhost:$PORT"
echo "PID: $NEW_PID"
echo "Log: $LOG_FILE"
