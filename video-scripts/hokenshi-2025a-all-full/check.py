#!/usr/bin/env python3
"""Validate this unit against pinned question data. Run: python video-scripts/hokenshi-2025a-all-full/check.py

Uses only Python stdlib. A fetched bare repository may be supplied with --git-dir.
If the pinned commit is unavailable locally, the workspace origin/main is accepted
only when every source file has exactly the SHA-256 recorded in the manifest.
This is a script check; it does not claim synthesis, ASR, or video validation.
"""
import argparse
import collections
import datetime
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--git-dir')
args = parser.parse_args()
manifest = json.loads((HERE / 'manifest.json').read_text())
git = ['git'] + (['--git-dir=' + args.git_dir] if args.git_dir else [])
errors = []
warnings = []
def check(ok, message, into=errors):
    if not ok:
        into.append(message)
def show(ref, path):
    return subprocess.check_output(git + ['show', ref + ':' + path], cwd=ROOT, stderr=subprocess.DEVNULL)
def nonempty(obj, fields, where):
    for field in fields:
        check(field in obj and obj[field] is not None and obj[field] != '' and obj[field] != [], where + ': empty/missing ' + field)
def compact(text):
    return re.sub(r'\s+', '', text)
def numbers(text):
    # Dates, counts, values and boundaries must survive spoken-format conversion.
    text = compact(text).replace('HbA1c', 'ヘモグロビンエーワンシー').replace('kg/m2', 'キログラム毎平方メートル')
    text = re.sub(r'(?<=\d),(?=\d{3})', '', text)
    text = text.replace('コビッドじゅうきゅう', 'コビッド19').replace('エヌきゅうじゅうご', 'エヌ95')
    return collections.Counter(re.findall(r'\d+(?:\.\d+)?', text))
def protected(text):
    return collections.Counter(re.findall(r'できない|できる|しなければならない|してはならない|しなくてもよい|以上|超える|未満|以下|以前|以後|誤っている|不適切|適切でない|正しい|最も|優先度|のみ|限り|必ず|原則|例外|除く|ただし|全て|すべて|いずれか|少なくとも', text))

nonempty(manifest, ['unitId', 'channel', 'questionIds', 'created_at', 'source_revision'], 'manifest')
check(manifest['unitId'] == HERE.name, 'unitId mismatch')
check(manifest['channel'] == '@kakomon-ai-biz', 'channel mismatch')
check(bool(re.fullmatch('[0-9a-f]{40}', manifest['source_revision'])), 'invalid source revision')
source_revision_used = manifest['source_revision']
try:
    source_bytes = {p: show(source_revision_used, p) for p in manifest['source_files']}
except subprocess.CalledProcessError:
    source_revision_used = 'origin/main'
    source_bytes = {p: show(source_revision_used, p) for p in manifest['source_files']}
questions = {}
for p, raw in source_bytes.items():
    check(hashlib.sha256(raw).hexdigest() == manifest['source_file_sha256'][p], p + ': source hash mismatch')
    for q in json.loads(raw):
        if q['id'] in manifest['questionIds']:
            check(q['id'] not in questions, 'duplicate source ID ' + q['id'])
            questions[q['id']] = q
try:
    units = json.loads(show(manifest['brief_revision'], 'ops/video/cloud-units.json'))
    unit = next(u for u in units[manifest['channel']] if u['unitId'] == manifest['unitId'])
    check(unit['questionIds'] == manifest['questionIds'], 'unit question order mismatch')
except (subprocess.CalledProcessError, StopIteration):
    errors.append('cannot validate pinned unit list')
ref = json.loads((HERE / manifest['official_answer_reference']).read_text())
expected_ids = manifest['questionIds']
check(len(set(expected_ids)) == len(expected_ids) == 109, 'unit question count/duplicate mismatch')
check(set(p.stem for p in (HERE / 'reading').glob('*.json')) == set(expected_ids), 'reading file set mismatch')
roles = set('title figure_notice prompt condition figure_overview choice ask reveal reason summary recap opening_note cta'.split())
transforms = set('format label number_unit formula figure oral_reference oral_syntax'.split())
raw_symbols = re.compile(r'[⇒→≦≧≤≥Ω①-⑳²³χγ×÷＝=<>＜＞/%％℃—－−^()（）〈〉]|[A-Za-z]')
results = []
for pos, qid in enumerate(expected_ids):
    start = len(errors)
    p = HERE / 'reading' / (qid + '.json')
    try:
        d = json.loads(p.read_text())
        q = questions[qid]
        nonempty(d, ['question_id', 'source_revision', 'source', 'original', 'ask', 'segments', 'explanations'], qid)
        check(d['question_id'] == qid and d['source_revision'] == manifest['source_revision'], qid + ': identity/revision mismatch')
        nonempty(d['source'], ['paper_url', 'answer_url', 'attribution'], qid + '/source')
        check(d['source']['paper_url'] == q['sourcePdfUrl'] and d['source']['answer_url'] == q['sourceAnswerUrl'], qid + ': source URLs mismatch')
        o = d['original']
        nonempty(o, ['prompt', 'choices', 'answer_official_label'], qid + '/original')
        check(isinstance(o.get('conditions'), list), qid + ': missing conditions array')
        check(o['prompt'] == q['question'], qid + ': prompt differs from source')
        expected_choices = [dict(label_official=str(i+1), text=t) for i,t in enumerate(q['choices'].values())]
        check(o['choices'] == expected_choices, qid + ': choices/order differ from source')
        ans = q['answer'] if isinstance(q['answer'], list) else [q['answer']]
        answer = ''.join(str(list(q['choices']).index(k)+1) for k in ans)
        check(answer == q['officialAnswerNumber'] == o['answer_official_label'] == ref['answers'][qid], qid + ': answer label mismatch')
        nonempty(d['ask'], ['text', 'direction', 'selection'], qid + '/ask')
        check(compact(d['ask']['text']) in compact(q['question']), qid + ': ask is not an original excerpt')
        check(d['ask']['direction'] in ('correct','incorrect','other'), qid + ': invalid direction')
        check(d['ask']['selection'] in ('one','all','count'), qid + ': invalid selection')
        check(d['ask']['selection'] == ('count' if len(ans)>1 else 'one'), qid + ': selection mismatch')
        if len(ans)>1:
            check(d['ask'].get('required_count') == len(ans) and re.search(r'2つ選べ', d['ask']['text']), qid + ': missing selection count in ask')
        segments = d['segments']
        ids = [s['id'] for s in segments]
        check(len(ids) == len(set(ids)), qid + ': duplicate segment IDs')
        for s in segments:
            nonempty(s, ['id','role','source_ref','say'], qid + '/segment')
            check(isinstance(s.get('transform_codes'), list) and set(s['transform_codes']) <= transforms, s['id'] + ': invalid transforms')
            check(s['role'] in roles, s['id'] + ': invalid role')
            check(not raw_symbols.search(s['say']), s['id'] + ': unconverted symbol/Latin literal')
            check(not re.search(r'考え(?:る時間|てください)|[3３三]秒', s['say']), s['id'] + ': inserted thinking cue')
            if s['role'] != 'figure_notice':
                check(not re.search(r'ここを見て|こちらをご覧|この図の|この赤い|下の表',s['say']), s['id'] + ': screen-only wording')
        reveal = [s for s in segments if s['role']=='reveal']
        check(len(reveal)==1 and reveal[0].get('choice_label')==answer, qid + ': reveal answer mismatch')
        if reveal:
            spoken = reveal[0]['say'].split('。')[0]
            check(re.findall(r'(\d)番',spoken) == list(answer), qid + ': spoken answer mismatch')
        expected_refs = ['prompt'] + [f'conditions[{i}]' for i in range(len(o['conditions']))] + [f'choices[{c["label_official"]}]' for c in o['choices']]
        read_segments = [s for s in segments if s['role'] in ('prompt','condition','choice')]
        for source_ref in expected_refs:
            linked = [s for s in read_segments if s['source_ref']==source_ref]
            check(bool(linked), qid + ': missing source_ref ' + source_ref)
        # Check every original numeric value and protected term, not only the existence of refs.
        for source_ref, text in [('prompt', o['prompt'])] + [(f'choices[{c["label_official"]}]',c['text']) for c in o['choices']]:
            linked = [s for s in read_segments if s['source_ref']==source_ref]
            said = ''.join(re.sub(r'^\d番。','',s['say']) for s in linked)
            check(numbers(text) == numbers(said), qid + ': numeric omission/change ' + source_ref)
            for term,n in protected(text).items():
                check(protected(said)[term] == n, qid + ': protected term change ' + source_ref + '/' + term)
        check([s.get('choice_label') for s in segments if s['role']=='choice'] == [c['label_official'] for c in o['choices']],qid+': spoken choice order mismatch')
        order = [s['role'] for s in segments]
        check(order.index('choice') < order.index('ask') < order.index('reveal') < order.index('reason') < order.index('summary'), qid + ': sequence mismatch')
        check(max(i for i,r in enumerate(order) if r=='choice') < order.index('ask'),qid+': choices after ask')
        for e,c in zip(d['explanations'],o['choices']):
            nonempty(e,['choice_label','verdict','judgement_span','reason_mode','covered_by'], qid+'/explanations')
            correct=c['label_official'] in answer
            check(e['choice_label']==c['label_official'] and e['verdict']==('correct' if correct else 'incorrect'),qid+': verdict mismatch')
            check(e['judgement_span'] in c['text'],qid+': judgement span not in source')
            check('error_span' in e and (e['error_span'] is None if correct else bool(e['error_span']) and e['error_span'] in c['text']),qid+': error span mismatch')
            check(e['reason_mode'] in ('detailed','brief','omitted_trivial'),qid+': invalid reason mode')
            covered=next((s for s in segments if s['id']==e['covered_by']),None)
            check(covered is not None and covered['role']=='reason',qid+': broken covered_by')
            if e['reason_mode']!='omitted_trivial' and not correct:
                check(covered is not None and covered.get('choice_label')==e['choice_label'],qid+': missing distractor explanation')
        check(len(d['explanations'])==len(o['choices']),qid+': explanation count mismatch')
        if q.get('hasImage'):
            nonempty(d,['figures'],qid)
            check(any(s['role']=='figure_notice' and s['say']=='次は図の問題です。画面を見られる方は図をご覧ください。' for s in segments),qid+': missing figure notice')
            check(any(s['role']=='figure_overview' and s['say'] for s in segments),qid+': missing figure overview')
            for f in d['figures']:
                check(f['kind'] in ('diagram','table','formula'),qid+': figure kind invalid')
                check(f['audio_mode']==('overview' if f['kind']=='diagram' else 'full'),qid+': figure reading mode mismatch')
                check(any(s['source_ref']==f['id'] and s['role']=='figure_overview' for s in segments),qid+': missing figure reference')
        if pos!=0:check('opening_note' not in order,qid+': opening inside program')
        if pos!=len(expected_ids)-1:check('cta' not in order,qid+': CTA inside program')
        results.append(dict(question_id=qid,status='pass' if len(errors)==start else 'fail',choice_count=len(o['choices']),source_refs=expected_refs,segment_count=len(segments),has_figure=bool(q.get('hasImage'))))
    except (OSError, ValueError, KeyError, IndexError, TypeError) as exc:
        errors.append(qid + ': ' + str(exc))
        results.append(dict(question_id=qid,status='fail'))

# Optional fields may intentionally be empty: original.conditions, positive error_span,
# figures.gist_note (needed only for a >45s explanation), and transforms with no edits.
report = dict(unitId=manifest['unitId'],checked_at=datetime.datetime.now(datetime.timezone.utc).isoformat(),status='pass' if not errors else 'fail',scope='台本JSONのみ。音声合成・query・ASR・映像・別モデル査読は未実施。',source_revision=manifest['source_revision'],source_data_read_from=source_revision_used,source_hashes_verified=True,files_checked=len(results),passed=sum(r['status']=='pass' for r in results),failed=sum(r['status']=='fail' for r in results),checks=['必須項目・型','原文prompt・全選択肢の一致','unitの問IDと順序','source_refの本文・条件・全肢の網羅','原文の数値・保護語の保存','sayの未変換記号と英字','データおよび公式PDFの正答ラベル・reveal・verdictの一致','選択肢順・問いの選択個数・role順序','図表の案内・説明・読み上げ形式','explanationsの参照整合性'],failure_count=len(errors),warning_count=len(warnings),errors=errors,warnings=warnings,results=results)
(HERE / 'check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({k:report[k] for k in ['status','files_checked','passed','failed','failure_count','warning_count']},ensure_ascii=False))
for error in errors:print(error)
sys.exit(1 if errors else 0)
