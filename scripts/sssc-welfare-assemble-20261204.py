#!/usr/bin/env python3
"""reports/sssc-welfare-20261204/draft/*.json から data/questions/{shakai,seishin}/<年度>-annual.json を組み立てる。
questionPdfs は PDF マニフェスト（ops/source-pdfs-20261204）の URL と SHA256 から作る。"""
import json, sys, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PDFS = os.environ.get("SSSC_PDFS", "/tmp/claude-0/s/437455170844/scratchpad/pdfs")
D = f"{ROOT}/reports/sssc-welfare-20261204/draft"
keys = json.load(open(f"{ROOT}/reports/sssc-welfare-20261204/answer-keys.json"))

def manifest(slug, ed):
    m = json.load(open(f"{PDFS}/{slug}/{ed}/manifest.json"))
    return {f["filename"]: f for f in m["files"]}

def load(names):
    qs, wh, notes = [], [], []
    for n in names:
        d = json.load(open(f"{D}/{n}.json"))
        qs += d["questions"]; wh += d.get("withheld", []); notes += d.get("notes", [])
    order = {"kyotsu": 0, "senmon": 1}
    qs.sort(key=lambda q: (order[q["session"]], q["number"]))
    wh.sort(key=lambda w: (order[w["session"]], w["number"]))
    return qs, wh, notes

def build(exam, slug, ed, year, title, rnd, examDate, period, answerFile, answerUrl, indexUrl, names, out, kyotsu_in_file=True):
    qs, wh, _ = load(names)
    mf = manifest(slug, ed)
    used = sorted({q["pdfFile"] for q in qs})
    pdfs = {}
    for f in used:
        e = mf[f]
        pdfs[f] = {"url": e["originalUrl"], "sha256": e["sha256"]}
    ans = mf[answerFile]
    doc = {"exam": exam, "title": title, "round": rnd, "fiscalYear": year, "examDate": examDate,
           "lawNoticePeriod": period, "lastUpdated": "2026-12-04", "indexUrl": indexUrl,
           "answerUrl": ans["originalUrl"], "answerSha256": ans["sha256"],
           "questionPdfs": pdfs}
    if wh: doc["withheld"] = wh
    doc["questions"] = qs
    json.dump(doc, open(f"{ROOT}/{out}", "w"), ensure_ascii=False, indent=1)
    print(out, len(qs), "withheld", len(wh))

SH = "https://www.sssc.or.jp/shakai/past_exam/index.html"
SE = "https://www.sssc.or.jp/seishin/past_exam/index.html"
which = sys.argv[1:]
if "shakai35" in which:
    build("shakai", "shakai", "35", 2022, "第35回（令和4年度）社会福祉士国家試験", 35, "2023-02-05", "令和5年2月",
          "20230307_35shakai_happyou.pdf", "https://www.sssc.or.jp/shakai/past_exam/pdf/no35/s_happyou.pdf", SH,
          ["shakai35-kyotsu", "shakai35-senmon"], "data/questions/shakai/2022-annual.json")
if "shakai34" in which:
    build("shakai", "shakai", "34", 2021, "第34回（令和3年度）社会福祉士国家試験", 34, "2022-02-06", "令和4年2月",
          "20220315_34shakai_happyou.pdf", "https://www.sssc.or.jp/shakai/past_exam/pdf/no34/s_happyou.pdf", SH,
          ["shakai34-kyotsu", "shakai34-senmon"], "data/questions/shakai/2021-annual.json")
if "seishin25" in which:
    build("seishin", "seishin", "25", 2022, "第25回（令和4年度）精神保健福祉士国家試験", 25, "2023-02-04/2023-02-05", "令和5年2月",
          "se_kijun_seitou.pdf", "https://www.sssc.or.jp/seishin/past_exam/pdf/no25/se_kijun_seitou.pdf", SE,
          ["seishin25-senmon"], "data/questions/seishin/2022-annual.json")
if "seishin24" in which:
    build("seishin", "seishin", "24", 2021, "第24回（令和3年度）精神保健福祉士国家試験", 24, "2022-02-05/2022-02-06", "令和4年2月",
          "20220315_24seishin_happyou.pdf", "https://www.jaswe.jp/TEST/20220315_24seishin_happyou.pdf", SE,
          ["seishin24-senmon"], "data/questions/seishin/2021-annual.json")
