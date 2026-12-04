#!/usr/bin/env python3
"""下書きJSONを公式正答表（answer-keys.json）と機械照合する。不一致は1件でも exit 1。"""
import json, sys, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
K = json.load(open(f"{ROOT}/reports/sssc-welfare-20261204/answer-keys.json"))
D = f"{ROOT}/reports/sssc-welfare-20261204/draft"
SPEC = {  # draft名: (answer-keys のキー, session, 期待番号の範囲)
    "shakai35-kyotsu": ("shakai35", "kyotsu", range(1, 84)),
    "shakai35-senmon": ("shakai35", "senmon", range(84, 151)),
    "shakai34-kyotsu": ("shakai34", "kyotsu", range(1, 84)),
    "shakai34-senmon": ("shakai34", "senmon", range(84, 151)),
    "seishin25-senmon": ("seishin25", "senmon", range(1, 81)),
    "seishin24-senmon": ("seishin24", "senmon", range(1, 81)),
    "shakai37-missing3": ("shakai37", "kyotsu", [4, 69, 76]),
}
bad = 0
for name in sys.argv[1:] or SPEC:
    key, sess, rng = SPEC[name]
    d = json.load(open(f"{D}/{name}.json"))
    qs, wh = d["questions"], d.get("withheld", [])
    nums = [q["number"] for q in qs]; wnums = [w["number"] for w in wh]
    errs = []
    if sorted(nums + wnums) != sorted(rng): errs.append(f"番号 不足/重複: missing={sorted(set(rng)-set(nums+wnums))} dup={[n for n in set(nums+wnums) if (nums+wnums).count(n)>1]}")
    for q in qs:
        n = str(q["number"]); a = K[key][sess][n]
        if q["session"] != sess: errs.append(f"{n}: session")
        if q["officialAnswer"] != a: errs.append(f"{n}: 正答 {q['officialAnswer']} != 公式 {a}")
        if len(q["choices"]) != 5 or len(q["choiceExplanations"]) != 5: errs.append(f"{n}: 肢/解説の数")
        for i, t in enumerate(q["choiceExplanations"]):
            if len(t.strip()) < 25: errs.append(f"{n}: 肢{i+1}解説が短い")
            exp_ok = (i + 1) in a
            if exp_ok and not t.startswith("正しい"): errs.append(f"{n}: 肢{i+1}は正答なのに「正しい」で始まらない")
            if not exp_ok and not t.startswith("誤り"): errs.append(f"{n}: 肢{i+1}は誤答なのに「誤り」で始まらない")
            if "公式正答には含まれません" in t or "公式正答ではありません" in t: errs.append(f"{n}: 肢{i+1}に定型文")
        if not (60 <= len(q["summary"]) <= 400): errs.append(f"{n}: summary長 {len(q['summary'])}")
        if len(a) == 2 and "2つ選びなさい" not in q["question"] and q["number"] != 1: errs.append(f"{n}: 2つ選び表記なし")
        if "、" in q["question"] + "".join(q["choices"]): errs.append(f"{n}: PDFに無い「、」の疑い")
    for w in wh:
        if w["session"] != sess or len(w["reason"]) < 20: errs.append(f"withheld {w['number']} 形式")
        if w["status"] == "OFFICIAL_NO_ANSWER" and K[key][sess][str(w["number"])] != []: errs.append(f"withheld {w['number']}: 公式は「なし」でない")
    for n in K[key][sess]:
        if int(n) in rng and K[key][sess][n] == [] and int(n) not in wnums: errs.append(f"{n}: 公式「なし」なのに作成済み")
    print(f"{name}: questions={len(qs)} withheld={len(wh)} errors={len(errs)}")
    for e in errs[:40]: print("  -", e)
    bad += len(errs)
sys.exit(1 if bad else 0)
