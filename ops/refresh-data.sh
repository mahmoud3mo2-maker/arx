#!/bin/bash
# Refresh the health file and the last-known-good snapshot, and publish only
# those. No deploy, no asset hash change, so the build that is live stays live.
#   bash ops/refresh-data.sh
# Use ops/refresh.sh instead when you actually want a deploy.
set -e
cd "$(dirname "$0")/.."
node ops/snapshot.mjs > /tmp/arx-snapshot.log 2>&1 || { cat /tmp/arx-snapshot.log; exit 1; }
node ops/health.mjs > /tmp/arx-health.log 2>&1 || { cat /tmp/arx-health.log; exit 1; }
git add data/snapshot.json data/health.json ops/
if git diff --cached --quiet; then
  echo "nothing to publish"
else
  git commit -q -m "refresh health file and snapshot $(date -u +%FT%TZ)"
  git -c credential.helper='!f() { echo username=x-access-token; echo "password=$(cat /home/sandbox/.vault/github-token-arx-deploy-607cc3/password)"; }; f' push -q origin main
  echo "pushed $(git log --oneline -1)"
fi
python3 - <<'PY'
import json
h=json.load(open('data/health.json')); s=json.load(open('data/snapshot.json'))
print('health checked_at   ', h['checked_at'])
print('snapshot generated_at', s.get('generated_at'))
print('primary listings    ', h['projects']['primary']['counts']['listings'])
print('mirror listings     ', h['projects']['mirror']['counts']['listings'])
print('alerts on           ', h['info'].get('alerts_on'))
print('mirror behind       ', h['info']['mirror_behind_primary']['behind'])
PY
