#!/bin/bash
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is not installed. Download the LTS version from https://nodejs.org then run this again."
  open https://nodejs.org; exit 1
fi
[ -d node_modules ] || npm install || exit 1
(sleep 6; open http://localhost:3000/ar) &
npm run dev
