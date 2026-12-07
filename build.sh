#!/usr/bin/env bash
#
# build.sh — produces the minified production bundle in dist/
#
#   ./build.sh
#
# Requires:  npm install -D terser clean-css-cli
# Output:    dist/  (self-contained; upload or serve this folder)
#
# The readable sources in css/ and js/ remain the source of truth.
# dist/ is generated — do not hand-edit it.
#
set -euo pipefail
cd "$(dirname "$0")"

TESSER="${TESSER:-npx --yes terser}"
CLEANCSS="${CLEANCSS:-npx --yes clean-css-cli}"

echo "› minifying CSS"
mkdir -p dist/css
for f in style themes responsive; do
  $CLEANCSS -O2 --output "dist/css/$f.css" "css/$f.css"
  printf '    %-16s %6s -> %6s bytes\n' "$f.css" \
    "$(wc -c < "css/$f.css")" "$(wc -c < "dist/css/$f.css")"
done

echo "› minifying JS"
mkdir -p dist/js
for f in main navigation theme data hero-graph contact; do
  $TESSER "js/$f.js" --module --compress --mangle --output "dist/js/$f.js"
  printf '    %-16s %6s -> %6s bytes\n' "$f.js" \
    "$(wc -c < "js/$f.js")" "$(wc -c < "dist/js/$f.js")"
done

echo "› copying static assets"
mkdir -p dist/assets/fonts
cp assets/fonts/*.woff2 dist/assets/fonts/
cp favicon.svg og-image.png og-image.svg robots.txt sitemap.xml dist/

echo "› writing dist/index.html"
cp index.html dist/index.html

echo "✔ build complete"
echo "  dist/ size: $(du -sh dist | cut -f1)"
echo "  serve with: cd dist && python3 -m http.server 8000"
