#!/bin/bash
# 1問ずつ探索が済んだ区分（done/<exam>、.fail 除く）を3区分ずつ Astra 検品。使い方: audit-run.sh <同時数>
S=/tmp/claude-0/s/127184671437/scratchpad; F=$S/freq-v4; Q=$F/bundles5; B=$F/bundles2; KA=${1:-3}; AUD=$Q/audit
mkdir -p $AUD; [ -f $AUD/seed.txt ] || head -c 32 /dev/urandom | sha256sum | cut -c1-64 > $AUD/seed.txt
fails() { python3 -c "
import json,sys
print(sum(1 for l in open(sys.argv[1]) if isinstance(json.loads(l).get('diff'),(int,float)) and abs(json.loads(l)['diff'])>=2))" $1; }
while true; do
  [ -f $Q/STOP ] && break
  assigned=$(cat $AUD/*.exams 2>/dev/null)
  free=$(for e in $(cat $Q/order.txt); do [ -f $Q/done/$e ] && [ ! -f $Q/done/$e.fail ] && ! echo "$assigned" | grep -qx $e && echo $e; done)
  remaining=$(for e in $(cat $Q/order.txt); do [ -f $Q/done/$e ] || echo $e; done | wc -l)
  set -- $free
  while [ $# -ge 3 ] || { [ $# -ge 1 ] && [ $remaining = 0 ]; }; do
    k=$(ls $AUD/*.exams 2>/dev/null | wc -l); aid=$(printf "V%03d" $((k+1)))
    printf "%s\n" "$@" | head -3 > $AUD/$aid.exams; shift $(( $# < 3 ? $# : 3 ))
  done
  n=$(pgrep -fc "bundles5/audit/V[0-9]*.final.md")
  for f in $(ls $AUD/*.exams 2>/dev/null | sort); do
    aid=$(basename $f .exams); [ -s $AUD/$aid.final.md ] && continue
    pgrep -f "bundles5/audit/$aid.final.md" >/dev/null && continue
    [ $n -ge $KA ] && break
    t=$(( $(cat $Q/audit.log 2>/dev/null | grep -c "^astart $aid ") - $(cat $Q/audit.log 2>/dev/null | grep -c "^aquota $aid ") )); [ "$t" -ge 3 ] && continue
    ex=$(tr '\n' ' ' < $f)
    sed -e "s#{ID}#$aid#g" -e "s#{AUD}#$AUD#g" -e "s#{POP}#$B/out/audit#g" -e "s#{EXAMS}#$ex#g" $F/audit-template.md > $AUD/$aid.md
    echo "astart $aid $ex $(date -u +%FT%T)" >> $Q/audit.log
    (cd /home/user/wt/freq && /opt/node22/bin/codex exec -m gpt-6.3-astra --add-dir /home/user/ipa-quiz-site/.git --add-dir $S -C /home/user/wt/freq -s workspace-write -c model_reasoning_effort=high -o $AUD/$aid.final.md "$(cat $AUD/$aid.md)" > $AUD/$aid.log 2>&1; rc=$?; echo "aend $aid rc=$rc $(date -u +%FT%T)" >> $Q/audit.log
     [ $rc != 0 ] && tail -c 3000 $AUD/$aid.log | grep -qiE "usage limit|rate.?limit|quota|credits|429|insufficient" && { echo "aquota $aid $(date -u +%FT%T)" >> $Q/audit.log; touch $Q/STOP; }
     if [ $rc != 0 ] || [ ! -s $AUD/$aid.final.md ]; then echo F >> $AUD/streak; else : > $AUD/streak; fi
     [ "$(grep -c F $AUD/streak 2>/dev/null)" -ge 2 ] && { echo "ABREAKER 検品が2回連続で失敗。全体停止 $(date -u +%FT%T)" >> $Q/audit.log; touch $Q/STOP; }
     for e in $ex; do [ -f $AUD/$e.jsonl ] && { nf=$(fails $AUD/$e.jsonl); [ "$nf" -le 5 ] && echo "PASS $e $nf" >> $Q/result.txt || echo "FAIL $e $nf" >> $Q/result.txt; }; done) &
    n=$((n+1)); sleep 3
  done
  [ $remaining = 0 ] && [ $(pgrep -fc "bundles5/audit/V") = 0 ] && [ -z "$(for f in $AUD/*.exams; do a=$(basename $f .exams); [ -s $AUD/$a.final.md ] || echo x; done)" ] && { echo "AUDIT ALL DONE $(date -u +%FT%T)" >> $Q/audit.log; break; }
  sleep 120
done
