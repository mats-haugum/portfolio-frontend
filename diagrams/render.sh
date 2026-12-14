#!/usr/bin/env bash
# Render every diagrams/<project>/*.mmd to public/projects/<project>/<name>.avif.
# Needs only Docker: Mermaid CLI renders a 2x PNG, then sharp (from node_modules)
# encodes AVIF. Print the final pixel size - data.ts width/height must match it.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root"
for src in diagrams/*/*.mmd; do
  project="$(basename "$(dirname "$src")")"
  name="$(basename "$src" .mmd)"
  out="public/projects/$project"
  mkdir -p "$out"
  docker run --rm -u "$(id -u):$(id -g)" -v "$root":/data minlag/mermaid-cli \
    -i "/data/$src" -o "/data/diagrams/$project/$name.png" \
    -c /data/diagrams/mermaid.config.json -b '#15171b' -s 2 >/dev/null
  docker run --rm -u "$(id -u):$(id -g)" -v "$root":/app -w /app node:22-alpine node -e "
    const sharp = require('sharp');
    sharp('diagrams/$project/$name.png').avif({ quality: 70 }).toFile('$out/$name.avif')
      .then(i => console.log('$out/$name.avif', i.width + 'x' + i.height));"
  rm "diagrams/$project/$name.png"
done
