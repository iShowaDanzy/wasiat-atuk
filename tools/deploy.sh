#!/bin/sh
# Build and publish to GitHub Pages: https://ishowadanzy.github.io/wasiat-atuk/
set -e
cd "$(dirname "$0")/.."
npm run build
cd dist
touch .nojekyll
rm -rf .git
git init -q -b gh-pages
git add -A
git commit -q -m "Deploy build"
git push -q -f https://github.com/iShowaDanzy/wasiat-atuk.git gh-pages
rm -rf .git
echo "Pushed. Live in about a minute: https://ishowadanzy.github.io/wasiat-atuk/"
