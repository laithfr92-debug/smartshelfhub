#!/bin/bash
cd "$(dirname "$0")/../.."
mkdir -p out/batch
for f in content/batch-2026-12/*.json; do
  n=$(basename "$f" .json); [ "$n" = posts ] && continue
  [ -f "out/batch/$n.mp4" ] && continue
  npx remotion render PhotoReel "out/batch/$n.mp4" --props="$f" --log=error >/dev/null 2>&1 && echo "done $n" || echo "FAIL $n"
done
echo ALL_DONE
