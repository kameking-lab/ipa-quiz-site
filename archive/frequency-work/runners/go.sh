#!/bin/bash
# 合図で一気に流す。使い方: go.sh <塊の同時数> <検品の同時数> [直しの同時数]   例: go.sh 16 4
S=/tmp/claude-0/s/127184671437/scratchpad; Q=$S/freq-v4/bundles5; K=${1:-12}; KA=${2:-3}; KR=${3:-2}
rm -f $Q/STOP
pgrep -f "bundles5/chunk-run" >/dev/null || setsid nohup $Q/chunk-run2.sh $K $(cat $Q/order.txt) >> $Q/chunk-run.out 2>&1 < /dev/null &
pgrep -f "bundles5/audit-run.sh" >/dev/null || setsid nohup $Q/audit-run.sh $KA >> $Q/audit-run.out 2>&1 < /dev/null &
pgrep -f "bundles5/repair-run.sh" >/dev/null || setsid nohup $Q/repair-run.sh $KR >> $Q/repair-run.out 2>&1 < /dev/null &
pgrep -f "diskguard.sh" >/dev/null || setsid nohup $S/diskguard.sh > /dev/null 2>&1 < /dev/null &
# 頻出度の見せ方の実装（#1104 のワークツリー、1回だけ）
J=$Q/jobs; [ -f $J/ui-freq-paywall.started ] || { touch $J/ui-freq-paywall.started; (cd /home/user/wt/fqship && setsid nohup /opt/node22/bin/codex exec -m gpt-6.3-astra --add-dir /home/user/ipa-quiz-site/.git --add-dir $S -C /home/user/wt/fqship -s workspace-write -c model_reasoning_effort=high -o $J/ui-freq-paywall.final.md "$(cat $J/ui-freq-paywall.md)" > $J/ui-freq-paywall.log 2>&1 < /dev/null &); }
sleep 5; echo "started: chunks K=$K audits KA=$KA repairs KR=$KR"
