#!/usr/bin/env bash
# Pretty-print a source part so it can be read. Usage: bash tools/pretty.sh src/parts/07-reels.js
set -e
f="${1:?usage: bash tools/pretty.sh <part file>}"
prettier --parser babel "$f"
