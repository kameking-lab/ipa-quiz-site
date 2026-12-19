#!/bin/bash
# 使い方: chunk-run.sh <同時数> <exam...>   塊を並列実行 → 区分の全塊完了で合成・build（done/<exam> を作る）
S=/tmp/claude-0/s/127184671437/scratchpad; F=$S/freq-v4; Q=$F/bundles5; K=$1; shift; EXAMS="$@"
L=$S/heavy.lock; W=/home/user/wt/freq; G=scripts/frequency/general
export TSX_DISABLE_CACHE=1 TSX_TSCONFIG_PATH=scripts/tsconfig.question-corpus.json NODE_OPTIONS=--max-old-space-size=9216
mkdir -p $Q/done $Q/runlog; : > $Q/runlog/streak
qn() { [ -f $Q/out/$1/$2.jsonl ] && cut -c1-200 $Q/out/$1/$2.jsonl | grep -o '"questionId":"[^"]*"' | sort -u | wc -l || echo 0; }
cst() { if [ -n "$2" ]; then local need have; need=$(awk -F'\t' -v c="$2" '$1==c{print NF-1}' $Q/plan/$1.txt); have=$( [ -f $Q/out/$1/$2.jsonl ] && cut -c1-200 $Q/out/$1/$2.jsonl | grep -o '"questionId":"[^"]*"' | sort -u | wc -l || echo 0); [ "$have" -ge "$need" ]; else (cd $W && node --import tsx $G/chunk-job.ts status "$1" >/dev/null 2>&1); fi; }
while true; do
  [ -f $Q/STOP ] && break
  left=0; live=0; n=$(pgrep -fc "bundles5/runlog/.*\.final\.md")
  for e in $EXAMS; do
    [ -f $Q/done/$e ] && continue; left=1
    [ -f $Q/plan/$e.txt ] || { (cd $W && flock $L node --import tsx $G/chunk-plan.ts rank $e >> $Q/runlog/plan.log 2>&1); }
    alldone=1
    for c in $(cut -f1 $Q/plan/$e.txt); do
      cst $e $c && continue; alldone=0
      pgrep -f "bundles5/runlog/$e-$c.final.md" >/dev/null && { live=1; continue; }
      t=$(( $(cat $Q/runlog/run.log 2>/dev/null | grep -c "^start $e $c ") - $(cat $Q/runlog/run.log 2>/dev/null | grep -c "^quota $e $c ") )); [ "$t" -ge 3 ] && { grep -q "^GIVEUP $e $c$" $Q/runlog/giveup.txt 2>/dev/null || echo "GIVEUP $e $c" >> $Q/runlog/giveup.txt; continue; }
      live=1; [ $n -ge $K ] && continue
      brief=$(cd $W && node --import tsx $G/chunk-job.ts brief $e $c 2>>$Q/runlog/plan.log); [ -f "$brief" ] || continue
      echo "start $e $c $(date -u +%FT%T)" >> $Q/runlog/run.log
      (h0=$(qn $e $c); cd $W && /opt/node22/bin/codex exec -m gpt-6.2-sol --add-dir /home/user/ipa-quiz-site/.git --add-dir $S -C $W -s workspace-write -c model_reasoning_effort=high -o $Q/runlog/$e-$c.final.md "$(cat $brief)" > $Q/runlog/$e-$c.log 2>&1; rc=$?; echo "end $e $c rc=$rc $(date -u +%FT%T)" >> $Q/runlog/run.log
       [ $rc != 0 ] && tail -c 3000 $Q/runlog/$e-$c.log | grep -qiE "usage limit|rate.?limit|quota|credits|429|insufficient" && { echo "quota $e $c $(date -u +%FT%T)" >> $Q/runlog/run.log; touch $Q/STOP; }
       # 歯止め: 異常終了または1問も進まなかった回が3回続いたら全体を止める（成功で数え直し）
       if [ $rc != 0 ] || [ "$(qn $e $c)" -le "$h0" ]; then echo F >> $Q/runlog/streak; echo "noprogress $e $c rc=$rc $(date -u +%FT%T)" >> $Q/runlog/run.log; else : > $Q/runlog/streak; fi
       [ "$(grep -c F $Q/runlog/streak 2>/dev/null)" -ge 3 ] && { echo "BREAKER 3回連続で進まず。全体停止 $(date -u +%FT%T)" >> $Q/runlog/run.log; touch $Q/STOP; }) &
      n=$((n+1)); sleep 2
    done
    if [ $alldone = 1 ] && cst $e; then
      if (cd $W && flock $L node --import tsx $G/chunk-merge.ts $e >> $Q/runlog/merge.log 2>&1 && flock $L node --import tsx $G/main.ts build $e --scratch $F/bundles2 --extra-candidates $F/bundles3/candidates,$F/bundles5/candidates --extra-judge $F/bundles3/judge,$F/bundles5/judge >> $Q/runlog/merge.log 2>&1); then
        touch $Q/done/$e; echo "merged $e $(date -u +%FT%T)" >> $Q/runlog/run.log
      else echo "MERGEFAIL $e $(date -u +%FT%T)" >> $Q/runlog/run.log; touch $Q/done/$e.fail; touch $Q/done/$e; fi
    fi
  done
  [ $left = 1 ] && [ $live = 0 ] && { echo "STUCK (3回失敗の塊あり。runlog/giveup.txt) $(date -u +%FT%T)" >> $Q/runlog/run.log; break; }
  [ $left = 0 ] && { echo "ALL DONE $EXAMS $(date -u +%FT%T)" >> $Q/runlog/run.log; break; }
  sleep 60
done
