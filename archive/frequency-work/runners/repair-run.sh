#!/bin/bash
# 検品に落ちた区分の直し。1区分につき直し1回＋新しい種で単独再検品1回まで。使い方: repair-run.sh <同時数>
# 利用ゼロ（value.tsv の value=0）の区分は直さない。直しても届かない・直さない区分は hidden.txt（頻出度を出さない）
S=/tmp/claude-0/s/127184671437/scratchpad; F=$S/freq-v4; Q=$F/bundles5; B=$F/bundles2; KR=${1:-2}; R=$Q/repair; A2=$Q/audit-r2; L=$S/heavy.lock
W=/home/user/wt/freq; EX="--extra-candidates $F/bundles3/candidates,$Q/candidates --extra-judge $F/bundles3/judge,$Q/judge"
export TSX_DISABLE_CACHE=1 TSX_TSCONFIG_PATH=scripts/tsconfig.question-corpus.json NODE_OPTIONS=--max-old-space-size=9216
mkdir -p $R $A2; [ -f $A2/seed.txt ] || head -c 32 /dev/urandom | sha256sum | cut -c1-64 > $A2/seed.txt
fails() { python3 -c "
import json,sys
print(sum(1 for l in open(sys.argv[1]) if isinstance(json.loads(l).get('diff'),(int,float)) and abs(json.loads(l)['diff'])>=2))" $1; }
hide() { grep -qx "$1" $Q/hidden.txt 2>/dev/null || { echo "$1" >> $Q/hidden.txt; echo "HIDE $1 $2 $(date -u +%FT%T)" >> $Q/repair.log; }; }
while true; do
  [ -f $Q/STOP ] && break
  n=$(pgrep -fc "bundles5/(repair|audit-r2)/.*final.md")
  for e in $(awk '$1=="FAIL"{print $2}' $Q/result.txt 2>/dev/null); do
    grep -qx "$e" $Q/hidden.txt 2>/dev/null && continue
    grep -q "^PASS $e " $Q/result.txt && continue
    v=$(awk -F'\t' -v e=$e '$1==e{print $2}' $Q/value.tsv); [ "${v:-0}" = 0 ] && { hide $e "利用ゼロのため直さない"; continue; }
    if [ ! -f $R/$e-r1.started ]; then
      [ $n -ge $KR ] && continue; touch $R/$e-r1.started
      nf=$(awk -v e=$e '$1=="FAIL"&&$2==e{print $3; exit}' $Q/result.txt)
      sed -e "s#{EXAM}#$e#g" -e "s#{R}#1#g" $Q/repair-template.md | python3 -c "import sys;t=sys.stdin.read();print(t.replace('{SITUATION}',sys.argv[1]))" "Astra 検品で不合格（2段階以上ずれ ${nf}問）。検品記録: $Q/audit/$e.jsonl（各問の astraMatches・cause）。" > $R/$e-r1.brief.md
      echo "rstart $e $(date -u +%FT%T)" >> $Q/repair.log
      (cd $W && /opt/node22/bin/codex exec -m gpt-6.2-sol --add-dir /home/user/ipa-quiz-site/.git --add-dir $S -C $W -s workspace-write -c model_reasoning_effort=high -o $R/$e-r1.final.md "$(cat $R/$e-r1.brief.md)" > $R/$e-r1.log 2>&1
       echo "rend $e rc=$? $(date -u +%FT%T)" >> $Q/repair.log
       if (cd $W && flock $L node --import tsx scripts/frequency/general/main.ts build $e --scratch $B $EX >> $Q/repair-build.log 2>&1); then touch $R/$e-r1.built; else touch $R/$e-r1.buildfail; fi) &
      n=$((n+1)); sleep 2; continue
    fi
    [ -f $R/$e-r1.buildfail ] && { hide $e "直しの生成失敗"; continue; }
    [ -f $R/$e-r1.built ] || continue
    if [ ! -f $A2/$e.started ]; then
      [ $n -ge $KR ] && continue; touch $A2/$e.started
      sed -e "s#{ID}#Q-$e#g" -e "s#{AUD}#$A2#g" -e "s#{POP}#$B/out/audit#g" -e "s#{EXAMS}#$e#g" $F/audit-template.md > $A2/Q-$e.md
      echo "qstart $e $(date -u +%FT%T)" >> $Q/repair.log
      (cd $W && /opt/node22/bin/codex exec -m gpt-6.3-astra --add-dir /home/user/ipa-quiz-site/.git --add-dir $S -C $W -s workspace-write -c model_reasoning_effort=high -o $A2/Q-$e.final.md "$(cat $A2/Q-$e.md)" > $A2/Q-$e.log 2>&1
       echo "qend $e rc=$? $(date -u +%FT%T)" >> $Q/repair.log
       if [ -f $A2/$e.jsonl ]; then nf=$(fails $A2/$e.jsonl); if [ "$nf" -le 5 ]; then echo "PASS $e $nf r2" >> $Q/result.txt; else echo "FAIL2 $e $nf" >> $Q/repair.log; touch $A2/$e.failed; fi; else touch $A2/$e.failed; fi) &
      n=$((n+1)); sleep 2; continue
    fi
    [ -f $A2/$e.failed ] && hide $e "直し後の再検品も不合格"
  done
  sleep 120
done
