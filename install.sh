#!/usr/bin/env bash
set -euo pipefail

DIR="${1:-78485136}"
command -v node >/dev/null || { echo "Node.js مورد نیاز است: https://nodejs.org" >&2; exit 1; }

git clone https://github.com/amirnamdar1389/onewp.git "$DIR"
cd "$DIR"
npm install
npm start
