#!/bin/bash
# 5分ごと: 終わった Codex 記録を台帳1行にして本体を消す／終わった塊・検品の標準出力を圧縮／空きが3GBを切ったら新規投入を止める（STOP）
S=/tmp/claude-0/s/127184671437/scratchpad; F=$S/freq-v4
while true; do
  python3 $S/meter.py --tidy --age 20 > /dev/null 2>&1
  find $F/bundles5/runlog $F/bundles5/audit -maxdepth 1 -name '*.log' -mmin +20 -size +100k -exec gzip -f {} \; 2>/dev/null
  a=$(df --output=avail -k /home/user | tail -1)
  if [ $a -lt 3000000 ]; then for d in bundles2 bundles3 bundles5; do touch $F/$d/STOP; done; echo "DISK STOP $(date -u +%FT%T) $a" >> $S/diskguard.log; fi
  sleep 300
done
