#!/bin/bash
S=/tmp/claude-0/s/127184671437/scratchpad; Q=$S/freq-v4/bundles5
tot=$(cat $Q/order.txt | wc -l); d=$(for e in $(cat $Q/order.txt); do [ -f $Q/done/$e ] && echo; done | wc -l)
echo "区分 $d/$tot 完了  塊 終了$(grep -c '^end' $Q/runlog/run.log 2>/dev/null)  検品 合格$(grep -c ^PASS $Q/result.txt 2>/dev/null) 不合格$(grep -c ^FAIL $Q/result.txt 2>/dev/null)  実行中 $(pgrep -fc "codex exec")  非表示 $(cat $Q/hidden.txt 2>/dev/null | wc -l)"
df -h /home/user | tail -1
