#!/bin/bash
# Regenerate the last-known-good snapshot and the health file, then publish both.
#   bash ops/refresh.sh
# Requires: node, and the deploy credentials the deploy script already uses.
set -e
cd "$(dirname "$0")/.."
node ops/snapshot.mjs
node ops/health.mjs > /dev/null
echo "snapshot rows: $(python3 -c "import json;d=json.load(open('data/snapshot.json'));print(d['counts'])")"
bash /workspace/deploy.sh "refresh snapshot and health file"
