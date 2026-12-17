#!/bin/bash
# 頻出度の作業データを 50MB 未満の xz 塊にまとめて、ブランチの archive/frequency-work/ に置く
set -e
S=/tmp/claude-0/s/127184671437/scratchpad; F=$S/freq-v4; W=/home/user/wt/freq; A=$W/archive/frequency-work
mkdir -p "$A"; rm -f "$A"/*.tar.xz.* "$A"/*.tar.xz
cd "$F"
pk() { name=$1; shift; tar cf - --exclude=value.tsv --exclude='*.log' --exclude='*.log.gz' --exclude='*.jpg' --exclude='*.png' --exclude='__pycache__' "$@" | xz -T4 -6 | split -b 45m -d -a 2 - "$A/$name.tar.xz."; }
pk 01-judge-b bundles2/judge
pk 02-judge-x bundles3/judge bundles3/candidates bundles3/*.md
pk 03-qc bundles5/candidates bundles5/judge bundles5/out bundles5/plan bundles5/done bundles5/audit bundles5/*.sh bundles5/*.md bundles5/*.txt
pk 04-built bundles2/out bundles2/audit bundles2/audit2 bundles2/audit-r2 bundles2/audit-qc bundles2/repair bundles2/*.sh bundles2/*.md
pk 05-general general/judge general/audit general/gen3 *.md *.tsv *.txt *.py *.json *.cjs
cp "$S/HANDOFF.md" "$A/HANDOFF.md"; cp "$S/meter.py" "$S/diskguard.sh" "$A/"
(cd "$A" && sha256sum *.tar.xz.* > SHA256SUMS)
ls -la "$A"; du -sh "$A"
