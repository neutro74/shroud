#!/bin/sh
# Restarts the local Shroud server on $PORT (default 8790); logs go to run/server.log.
PORT=${PORT:-8790}
cd "$(dirname "$0")/.."
PID=$(ss -ltnpH "sport = :$PORT" | sed -n 's/.*pid=\([0-9]*\).*/\1/p' | head -1)
[ -n "$PID" ] && kill "$PID" && sleep 0.5
mkdir -p run
PORT=$PORT BASE_PATH=${BASE_PATH:-} nohup node --max-http-header-size=81920 server/index.mjs > run/server.log 2>&1 &
for i in 1 2 3 4 5 6 7 8 9 10; do curl -sf "localhost:$PORT/health" >/dev/null && echo "shroud up on $PORT" && exit 0; sleep 0.4; done
echo "shroud failed to start"; cat run/server.log; exit 1
