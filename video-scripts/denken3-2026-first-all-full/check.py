#!/usr/bin/env python3
"""R5 台本の簡易検査。実行: python3 video-scripts/denken3-2026-first-all-full/check.py

stdlibのみ。manifestのSHAをgit showで読み、data/questionsとの一致を検証する。
合成音声・意味全体の査読の代わりにはしない。結果は同じディレクトリのcheck.json。
"""
import collections
import datetime
import hashlib
import json
from pathlib import Path
import re
import subprocess
import unicodedata

BASE = Path(__file__).resolve().parent
ROOT = BASE.parents[1]
REVISION_BASELINE = 'b8dec90a0f5a4827b7d5310843a4f2707a8fa932'
# 転記元は4科目を収録した公式正答PDF（manifestのSHA256）。
OFFICIAL_ANSWERS = {'theory': ('2', '4', '1', '3', '5', '4', '4', '1', '5', '4', '2', '2', '2', '4', '5', '3', '2', '1', '4', '4', '2', '2'), 'power': ('2', '5', '1', '2', '4', '1', '2', '5', '1', '5', '4', '3', '2', '2', '5', '3', '1', '4', '3', '5'), 'machine': ('2', '4', '1', '3', '2', '2', '2', '4', '3', '5', '4', '3', '4', '5', '3', '3', '2', '2', '5', '2', '5', '4'), 'law': ('3', '3', '2', '3', '4', '2', '4', '2', '2', '2', '4', '2', '5', '1', '1', '2')}
CALCULATIONS = {
    'theory': {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18},
    'power': {2, 6, 12, 13, 15, 16, 17},
    'machine': {2, 4, 6, 9, 11, 13, 14, 15, 16, 17},
    'law': {4, 11, 12, 13},
}
ROLES = set('title figure_notice prompt condition figure_overview choice ask reveal reason summary recap opening_note cta'.split())
TRANSFORMS = set('format label number_unit formula figure oral_reference oral_syntax'.split())
PROTECTED = '誤っている 正しい 不適切 適切 含まない できない できる しなければならない してはならない 以上 超える 未満 以下 以前 以後 ただし 全て いずれか 少なくとも 除く のみ 必ず 原則 しない 要しない'.split()
RAW = re.compile(r"[A-Za-z_\[\]{}<>^=+|/\\'ΩμΦΨΔπθωδ∠√×÷⇒≦≧①-⑳⁰-⁹²³％%]|[\u0300-\u036f]")
errors, warnings, rows = [], [], []

def git_show(rev, path):
    return json.loads(subprocess.check_output(['git', '-C', str(ROOT), 'show', f'{rev}:{path}']))

def require(ok, qid, check, detail):
    if not ok:
        errors.append({'question_id': qid, 'check': check, 'detail': detail})

def filled(obj, keys, qid, context):
    for key in keys:
        require(key in obj and obj[key] not in (None, '', [], {}), qid, 'required', f'{context}.{key}')

def scan_say(d):
    for seg in d['segments']:
        say = seg['say']
        bad = sorted(set(RAW.findall(say)))
        bad += [x for x in say if unicodedata.category(x) in ('Sm', 'So')]
        require(not bad, d['question_id'], 'raw_symbols', f"{seg['id']}: {bad}")
        if seg['role'] != 'figure_notice':
            require(not re.search('ここを見|こちらを見|ご覧ください|赤いところ', say), d['question_id'], 'screen_dependence', seg['id'])

manifest = json.loads((BASE / 'manifest.json').read_text())
filled(manifest, ['unitId', 'channel', 'questionIds', 'created_at', 'source_revision', 'brief_revision'], 'manifest', 'manifest')
revision = manifest['source_revision']
cloud = git_show(manifest['brief_revision'], 'ops/video/cloud-units.json')
unit = next(u for group in cloud.values() if isinstance(group, list) for u in group if isinstance(u, dict) and u.get('unitId') == manifest['unitId'])
require(manifest['questionIds'] == unit['questionIds'], 'manifest', 'question_order', 'cloud-units.json の全問・順序')
require(manifest['channel'] == unit['channelHandle'], 'manifest', 'channel', 'チャンネル一致')
require(set(p.stem for p in (BASE / 'reading').glob('*.json')) == set(unit['questionIds']), 'manifest', 'question_files', '全問の過不足')
cache = {}
official_offsets = collections.Counter()
warnings.extend(manifest.get('original_reading_warnings', []))
roles_total = collections.Counter()
for qid in manifest['questionIds']:
    start = len(errors)
    path = BASE / 'reading' / (qid + '.json')
    if not path.exists():
        require(False, qid, 'missing_file', str(path)); continue
    d = json.loads(path.read_text())
    filled(d, ['question_id', 'source_revision', 'source', 'original', 'ask', 'segments', 'explanations'], qid, 'root')
    require(d['question_id'] == qid and d['source_revision'] == revision, qid, 'source_revision', 'IDと固定SHA')
    filled(d['source'], ['paper_url', 'answer_url', 'data_path'], qid, 'source')
    data_path = d['source']['data_path']
    if data_path not in cache: cache[data_path] = git_show(revision, data_path)
    packet = cache[data_path]
    q = next(x for x in packet['questions'] if x['id'] == qid)
    require(d['source']['paper_url'] == q['sourcePdfUrl'], qid, 'source_urls', '問題URL')
    require(d['source']['answer_url'] == packet['sourceAnswerUrl'], qid, 'source_urls', '正答URL')
    if q['subject'] == 'law': require(d['source']['law_reference_date'] == '2026-04-01', qid, 'law_date', '公式冊子の法令基準日')
    original = d['original']
    filled(original, ['prompt', 'choices', 'answer_official_label'], qid, 'original')
    require('conditions' in original and isinstance(original['conditions'], list), qid, 'required', 'conditionsは空配列を許す')
    require(original['prompt'] == q['questionText'], qid, 'original_identity', 'promptが原文に完全一致')
    segs = d['segments']
    ids = {s['id'] for s in segs}
    require(len(ids) == len(segs), qid, 'segment_ids', 'segment IDの重複')
    for s in segs:
        filled(s, ['id', 'role', 'source_ref', 'say', 'transform_codes'], qid, 'segment')
        require(s['role'] in ROLES, qid, 'role', s['id'])
        require(set(s['transform_codes']) <= TRANSFORMS, qid, 'transform_codes', s['id'])
    refs = {s['source_ref'] for s in segs if s['role'] in ('prompt', 'condition', 'choice')}
    require('prompt' in refs, qid, 'source_coverage', 'promptの発話')
    expected_refs = ['prompt'] + [f'conditions[{i}]' for i in range(len(original['conditions']))]
    for ref in expected_refs:
        require(ref in refs, qid, 'source_coverage', ref)
    multi = len(q['slots']) > 1
    expected_choices, answers = [], {}
    for i, slot_data in enumerate(q['slots']):
        slot = '(' + chr(ord('a') + i) + ')' if multi else None
        cg = q['choiceGroups'][slot] if multi else q['choiceGroups']
        ans = slot_data['officialAnswer']; answers[slot] = ans
        ask = d['ask'][slot] if multi else d['ask']
        filled(ask, ['text', 'direction', 'selection'], qid, 'ask')
        require(ask['direction'] in ('correct', 'incorrect', 'other') and ask['selection'] in ('one', 'all', 'count'), qid, 'ask', str(slot))
        require(ask['text'] in (slot_data['prompt'] or q['questionText']), qid, 'ask_original', str(slot))
        if multi:
            require(slot_data['prompt'] in original['conditions'], qid, 'original_identity', '小問の問題文')
        for label, text in cg.items():
            ch = {'label_official': label, 'text': text}
            if slot: ch['subquestion'] = slot
            expected_choices.append(ch)
            ref = f'choices[{slot}:{label}]' if slot else f'choices[{label}]'
            require(ref in refs, qid, 'source_coverage', ref)
        group = [s for s in segs if s.get('subquestion') == slot]
        choices = [s for s in group if s['role'] == 'choice']
        require([s['choice_label'] for s in choices] == list(cg), qid, 'choice_order', str(slot))
        require(len({s['say'] for s in choices}) == len(cg), qid, 'distinct_choices', str(slot))
        reveal = [s for s in group if s['role'] == 'reveal']
        require(len(reveal) == 1, qid, 'answer_label', str(slot))
        if reveal:
            require(reveal[0].get('choice_label') == ans and reveal[0]['say'].startswith(f'正解は{ans}番。'), qid, 'answer_label', str(slot))
            order = [s['role'] for s in group]
            require(order.index('ask') > max(j for j, r in enumerate(order) if r == 'choice') and order.index('reveal') > order.index('ask'), qid, 'flow', str(slot))
        explanations = [e for e in d['explanations'] if e.get('subquestion') == slot]
        require([e['choice_label'] for e in explanations] == list(cg), qid, 'explanation_coverage', str(slot))
        for e in explanations:
            filled(e, ['choice_label', 'verdict', 'judgement_span', 'reason_mode', 'covered_by'], qid, 'explanation')
            correct = (e['choice_label'] != ans) if ask['direction'] == 'incorrect' else e['choice_label'] == ans
            require(e['verdict'] == ('correct' if correct else 'incorrect'), qid, 'verdict', str(slot) + e['choice_label'])
            require(e['selected'] == (e['choice_label'] == ans), qid, 'selected', str(slot) + e['choice_label'])
            require('error_span' in e and (correct or bool(e['error_span'])), qid, 'required', 'error_span')
            require(e['reason_mode'] in ('detailed', 'brief', 'omitted_trivial') and set(e['covered_by']) <= ids, qid, 'reason_mode', str(slot) + e['choice_label'])
    require(original['choices'] == expected_choices, qid, 'original_identity', '全肢の本文・ラベル・順序')
    require(original['answer_official_label'] == ({k: v for k, v in answers.items()} if multi else answers[None]), qid, 'answer_label', '原文の公式正答')
    # Protected words are checked per prompt/condition/choice, never against the reveal.
    for ref, raw in [('prompt', original['prompt'])] + [(f'conditions[{i}]', t) for i, t in enumerate(original['conditions'])] + [(f"choices[{c['subquestion']}:{c['label_official']}]" if c.get('subquestion') else f"choices[{c['label_official']}]", c['text']) for c in original['choices']]:
        spoken = ''.join(s['say'] for s in segs if s['source_ref'] == ref and s['role'] in ('prompt', 'condition', 'choice'))
        for word in PROTECTED:
            require(word not in raw or word in spoken, qid, 'protected_words', ref + ': ' + word)
    for fig in d.get('figures', []):
        require(fig['audio_mode'] == ('overview' if fig['kind'] == 'diagram' else 'full'), qid, 'figure_mode', fig['id'])
        if fig['kind'] == 'diagram':
            require(any(s['role'] == 'figure_notice' and s['say'] == '次は図の問題です。画面を見られる方は図をご覧ください。' for s in segs), qid, 'figure_notice', fig['id'])
            require(any(s['role'] == 'figure_overview' and s['source_ref'] == fig['id'] for s in segs), qid, 'figure_overview', fig['id'])
    scan_say(d)
    roles_total.update(s['role'] for s in segs)
    prior = git_show(REVISION_BASELINE, path.relative_to(ROOT).as_posix())
    revised_roles = {'reveal', 'reason', 'summary'}
    def preserved(doc):
        return {key: ([dict(seg, say=None) if seg['role'] in revised_roles else seg for seg in value]
                      if key == 'segments' else value)
                for key, value in doc.items() if key not in {'explanations', 'visuals', 'imageUrls'}}
    require(preserved(d) == preserved(prior), qid, 'protected_reading', '元の読み上げ、セグメントIDや設問データを比較')
    unchanged = [new['id'] for new, old in zip(segs, prior['segments'])
                 if new['role'] in revised_roles and new['say'] == old['say']]
    require(not unchanged, qid, 'post_answer_revised', str(unchanged))
    subject = q['subject']
    offset = official_offsets[subject]
    require(tuple(answers.values()) == OFFICIAL_ANSWERS[subject][offset:offset+len(answers)],
            qid, 'official_pdf_answer', '設問・小問ごとの公式正答と照合')
    official_offsets[subject] += len(answers)
    images = list(dict.fromkeys(p['url'] for fig in d.get('figures', []) for p in fig.get('source_pages', [])))
    require(d.get('imageUrls', []) == images and all((ROOT / 'public' / url.lstrip('/')).is_file() for url in images),
            qid, 'official_images', '既存の公式図表を接続')
    available = {g['id'] for g in segs if g['role'] in {'reason','summary','recap'}}
    used = set()
    for slide in d.get('visuals', []):
        targets = set(slide['after_segment'])
        require(bool(targets) and targets <= available and used.isdisjoint(targets), qid, 'visual_targets', str(targets))
        require(1 <= len(slide['rows']) <= 4 and all(len(row) >= 2 and all(row) for row in slide['rows']),
                qid, 'visual_rows', slide['title'])
        used.update(targets)
    if int(qid[-2:]) in CALCULATIONS[subject]:
        require(len(d.get('visuals', [])) == len(answers) and
                all(slide.get('pinned_numbers') for slide in d['visuals']),
                qid, 'calculation_pins', '計算条件を小問ごとに固定表示')
    rows.append({'question_id': qid, 'status': 'pass' if len(errors) == start else 'fail', 'choices': len(original['choices']), 'segments': len(segs), 'source_refs_checked': sorted(refs), 'sha256': hashlib.sha256(path.read_bytes()).hexdigest()})
require(dict(official_offsets) == {s: len(a) for s, a in OFFICIAL_ANSWERS.items()}, 'unit', 'official_answers_coverage', '公式80解答欄を全て確認')
require(roles_total['opening_note'] == 1 and roles_total['cta'] == 1, 'unit', 'unit_notes', '冒頭・末尾各1回')
all_say = ''.join(s['say'] for qid in manifest['questionIds'] for s in json.loads((BASE/'reading'/f'{qid}.json').read_text())['segments'])
require(all_say.count('2026年4月1日') == 1, 'unit', 'law_date_once', '冒頭のみ')
require(not re.search('3秒|三秒', all_say), 'unit', 'kit_pause', '考える間を発話しない')
report = {'unitId': manifest['unitId'], 'checked_at': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'source_revision': revision, 'brief_revision': manifest['brief_revision'], 'status': 'pass' if not errors else 'fail', 'files_checked': len(rows), 'choices_checked': sum(r['choices'] for r in rows), 'segments_checked': sum(r['segments'] for r in rows), 'checks': ['必須項目（非該当の空配列・error_spanを除く）', 'origin/main固定SHAとの問題文・全肢・ラベル・順序・出典・正答一致', 'prompt・独立条件・全選択肢のsource_ref網羅', 'sayの未変換の英字・数式・単位・番号記号', '正答ラベル・reveal・全肢判定', '保護語・全肢→問い→正答の順序・図の案内と要点'], 'error_count': len(errors), 'warning_count': len(warnings), 'errors': errors, 'warnings': warnings, 'limitations': ['source_refの網羅と保護語照合は意味全体の一致を証明しない。', 'VOICEVOX query・ASR・無音・音量・完成フレーム・別モデル査読はこの簡易検査の対象外。'], 'questions': rows}
report.update(revision_baseline=REVISION_BASELINE, official_answer_slots=sum(official_offsets.values()),
              official_answer_pdf_sha256=manifest['official_answer_pdf_sha256'])
report['checks'].extend(['元の読み上げ・IDを保持', '80解答欄の公式PDF照合', '図表の参照先・解説スライドの表示条件'])
(BASE/'check.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
print(json.dumps({k: report[k] for k in ['status','files_checked','choices_checked','segments_checked','error_count','warning_count']}, ensure_ascii=False))
for error in errors: print(json.dumps(error, ensure_ascii=False))
raise SystemExit(1 if errors else 0)
