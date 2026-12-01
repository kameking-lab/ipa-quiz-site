#!/usr/bin/env python3
"""Read-only source audit. Run: python video-scripts/shika-ishi-2026a-mondai-a-full/check.py"""
import collections
import datetime
import hashlib
import json
from pathlib import Path
import re
import subprocess
import unicodedata

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
manifest = json.loads((HERE / 'manifest.json').read_text())
errors = []
results = []

def check(condition, message):
    if not condition:
        errors.append(message)

def required(obj, keys, where):
    for key in keys:
        check(key in obj and obj[key] not in (None, '', [], {}), f'{where}: empty/missing {key}')

def show(revision, path):
    return subprocess.check_output(['git', 'show', f'{revision}:{path}'], cwd=ROOT)

def compact(text):
    return re.sub(r'\s+', '', unicodedata.normalize('NFKC', text))

required(manifest, ['unitId','channel','questionIds','created_at','source_revision'], 'manifest')
source_bytes = show(manifest['source_revision'], manifest['source_files'][0])
check(hashlib.sha256(source_bytes).hexdigest() == manifest['source_file_sha256'], 'source file hash mismatch')
questions = {q['id']: q for q in json.loads(source_bytes)}
units = json.loads(show(manifest['brief_revision'], 'ops/video/cloud-units.json'))
unit = next(u for u in units[manifest['channel']] if u['unitId'] == manifest['unitId'])
check(manifest['questionIds'] == unit['questionIds'], 'unit question order differs from brief')
check(len(manifest['questionIds']) == len(set(manifest['questionIds'])) == 83, 'question count/duplicate')
check(set(p.stem for p in (HERE/'reading').glob('*.json')) == set(manifest['questionIds']), 'missing/extra reading file')
reference = json.loads((HERE/'official-answer-reference.json').read_text())
check(reference['source_url'] in unit['answerUrlsFromData'], 'official answer URL differs from brief')
dictionary = json.loads((HERE/'reading-dictionary.json').read_text())
words, letters = dictionary['words'], dictionary['letters']

def oral(t):
 t=re.sub(r'[（(]\s*[）)]','空欄',t); t=unicodedata.normalize('NFKC',t);t=re.sub(r'\s+',' ',t).strip(); t=re.sub(r'(?<=[ぁ-んァ-ヶ一-龯]) (?=[ぁ-んァ-ヶ一-龯])','',t)
 # Ion strings are stored above using fullwidth plus, normalize keys as well.
 for a,b in sorted(words.items(),key=lambda x:-len(x[0])): t=t.replace(unicodedata.normalize('NFKC',a),b)
 t=t.replace('活性化第X因子','活性化第10因子').replace('第活性化第','活性化第')
 t=t.replace('1/2','2分の1').replace('接着面積/自由表面積','接着面積を自由表面積で割った値')
 t=re.sub(r'([0-9.]+)\s*[~〜～]\s*([0-9.]+)',r'\1から\2',t)
 t=t.replace('左→右','左から右への').replace('応力-ひずみ','応力とひずみ').replace('レニン-アンジオテンシン','レニン、アンジオテンシン')
 t=re.sub(r'([A-Z])',lambda m:letters[m[0]],t)
 t=t.replace('〈','、').replace('〉','、').replace('(','、').replace(')','、').replace('「','').replace('」','').replace('『','').replace('』','')
 t=t.replace('/','、').replace('%','パーセント').replace('－','なし').replace('―','、').replace('：','、').replace(':','、').replace('、。','。')
 return re.sub(r'、{2,}','、',t).strip(' 、')

allowed_roles = set('title figure_notice prompt condition figure_overview choice ask reveal reason summary recap opening_note cta'.split())
allowed_transforms = set('format label number_unit formula figure oral_reference oral_syntax'.split())
raw_symbols = re.compile(r'[A-Za-z⇒→≦≧≤≥Ω①-⑳²³χγαβ×÷＝=<>＜＞/%％℃－−^*()（）〈〉+~～※]')
protected_pattern = re.compile(r'できない|できる|しなければならない|してはならない|しなくてもよい|以上|超える|未満|以下|以前|以後|誤っている|適切でない|不適切|正しい|のみ|限り|必ず|原則|例外|除く|ただし|全て|すべて|いずれか|少なくとも')
manual_choice_questions = {42,44,62,70,76,82,87}
table_questions = {23,41,48,70,79}
for position, qid in enumerate(manifest['questionIds']):
    before = len(errors)
    d = json.loads((HERE/'reading'/f'{qid}.json').read_text())
    q = questions[qid]
    n = q['qNumber']
    required(d, ['question_id','source_revision','source','original','ask','segments','explanations'], qid)
    check(d['question_id'] == qid and d['source_revision'] == manifest['source_revision'], qid+': identity/revision')
    required(d['source'], ['paper_url','answer_url','attribution'], qid+'/source')
    check(d['source']['paper_url'] == q['sourcePdfUrl'] and d['source']['answer_url'] == q['sourceAnswerUrl'], qid+': source URL mismatch')
    o = d['original']
    required(o, ['prompt','choices','answer_official_label'], qid+'/original')
    check(o['prompt'] == q['question'], qid+': original prompt changed')
    check(isinstance(o.get('conditions'), list), qid+': conditions array missing')
    expected_choices = [{'label_official':chr(65+i),'text':v} for i,v in enumerate(q['choices'].values())]
    check(o['choices'] == expected_choices, qid+': original choice/order changed')
    mapped = ''.join(manifest['label_mapping'][k] for k in (q['answer'] if isinstance(q['answer'],list) else [q['answer']]))
    answer = q['officialAnswerNumber']
    check(mapped == answer == o['answer_official_label'] == reference['answers'][qid], qid+': answer label mismatch')
    required(d['ask'], ['text','direction','selection','required_count'], qid+'/ask')
    check(compact(d['ask']['text']) in compact(q['question']), qid+': ask not original excerpt')
    check(d['ask']['required_count'] == q['requiredSelections'] == len(answer), qid+': selection count')
    check(d['ask']['selection'] == ('one' if len(answer)==1 else 'count'), qid+': selection type')
    check(d['ask']['direction'] in ('correct','incorrect','other'), qid+': ask direction')
    check(f'{len(answer)}つ選べ' in compact(d['ask']['text']), qid+': ask omits requested number')
    segments = d['segments']
    segment_ids = [s['id'] for s in segments]
    check(len(segment_ids) == len(set(segment_ids)), qid+': duplicate segment ID')
    for s in segments:
        required(s, ['id','role','source_ref','say','transform_codes'], qid+'/segment')
        check(s['role'] in allowed_roles and set(s['transform_codes']) <= allowed_transforms, s['id']+': role/transform')
        check(not raw_symbols.search(s['say']), s['id']+': unconverted symbol/Latin literal')
        check(not re.search(r'考え(?:る時間|てください)|[3３三]秒',s['say']), s['id']+': thinking pause in script')
        if s['role'] != 'figure_notice':
            check(not re.search(r'ここを見て|この図の|下の表|こちらをご覧|この赤い',s['say']), s['id']+': screen-only wording')
    prompt_segments = [s for s in segments if s['role']=='prompt' and s['source_ref']=='prompt']
    check(''.join(s.get('source_text','') for s in prompt_segments) == q['question'], qid+': prompt source spans do not cover full text')
    choice_segments = [s for s in segments if s['role']=='choice']
    check([s['choice_label'] for s in choice_segments] == [c['label_official'] for c in expected_choices], qid+': choice label/order')
    for c in expected_choices:
        label=c['label_official']
        linked=[s for s in choice_segments if s['source_ref']==f'choices[{label}]']
        check(len(linked)==1, qid+': missing/duplicate choice source_ref '+label)
        if linked:
            s=linked[0]
            check(s.get('source_text')==c['text'],qid+': choice source span '+label)
            check(s['say'].startswith(letters[label]+'。'),qid+': spoken label '+label)
            if n not in manual_choice_questions:
                check(s['say']==letters[label]+'。'+oral(c['text']),qid+': choice content differs from dictionary '+label)
    # Structural coverage plus protected-word and numeric preservation for ordinary prose.
    # Tables and tooth notation have deliberate changes to number placement; they are reported separately.
    if n not in table_questions | {41,42,44,46,50,76}:
        source_prompt=re.sub(r'^\d+\s*','',q['question'])
        expected=oral(source_prompt)
        actual=''.join(s['say'] for s in prompt_segments)
        check(collections.Counter(protected_pattern.findall(expected)) == collections.Counter(protected_pattern.findall(actual)),qid+': protected term changed')
        check(collections.Counter(re.findall(r'\d+(?:\.\d+)?',expected)) == collections.Counter(re.findall(r'\d+(?:\.\d+)?',actual)),qid+': numeric value changed')
    for i in range(len(o['conditions'])):
        check(any(s['source_ref']==f'conditions[{i}]' for s in segments),qid+': missing condition source_ref')
    roles=[s['role'] for s in segments]
    check(roles.count('reveal')==roles.count('ask')==roles.count('summary')==1,qid+': reveal/ask/summary count')
    reveal=next(s for s in segments if s['role']=='reveal')
    check(reveal['choice_label']==answer,qid+': reveal label')
    check(reveal['say'].split('。')[0]=='正解は'+'と'.join(letters[a] for a in answer),qid+': spoken answer label')
    check(max(i for i,r in enumerate(roles) if r=='choice') < roles.index('ask') < roles.index('reveal') < roles.index('reason') < roles.index('summary'),qid+': segment order')
    if q.get('hasImage'):
        notice=[s for s in segments if s['role']=='figure_notice']
        overview=[s for s in segments if s['role']=='figure_overview']
        check(len(notice)==len(overview)==1,qid+': figure notice/overview missing')
        check(notice[0]['say']=='次は図の問題です。画面を見られる方は図をご覧ください。',qid+': figure notice wording')
        check(roles.index('figure_notice')==roles.index('title')+1,qid+': notice position')
        check(all(f['audio_mode']=='full' for f in d['figures'] if f['kind'] in ('table','formula')),qid+': non-full table/formula')
    if n in table_questions:
        check(any(f['kind']=='table' and f['audio_mode']=='full' and f.get('covered_by') for f in d['figures']),qid+': table full-read linkage')
    check(len(d['explanations'])==len(q['choices']),qid+': explanation coverage')
    for e in d['explanations']:
        required(e,['choice_label','verdict','judgement_span','reason_mode','covered_by'],qid+'/explanation')
        check('error_span' in e,qid+': missing error_span')
        check(e['verdict']==('correct' if e['choice_label'] in answer else 'incorrect'),qid+': verdict mismatch')
        check(e['reason_mode'] in ('detailed','brief','omitted_trivial'),qid+': reason_mode')
        check(e['covered_by'] in segment_ids,qid+': dangling explanation link')
    check(('opening_note' in roles)==(position==0),qid+': opening position')
    check(('cta' in roles)==(position==82),qid+': CTA position')
    results.append({'question_id':qid,'passed':len(errors)==before,'errors':errors[before:],'prompt_segments':len(prompt_segments),'choices':len(choice_segments),'official_answer':answer,'has_figure':bool(q.get('hasImage'))})

# Parse every added JSON, including dictionaries/references; check.json is the output.
for path in HERE.rglob('*.json'):
    if path.name not in ('check.json','check-log.json'):
        json.loads(path.read_text())
report={'unitId':manifest['unitId'],'checked_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),'source_revision':manifest['source_revision'],'brief_revision':manifest['brief_revision'],'status':'passed' if not errors else 'failed','question_count':len(results),'passed_count':sum(r['passed'] for r in results),'failure_count':len(errors),'errors':errors,'checks':['必須項目とJSON構文','原文prompt・全肢と順序の一致','source_refと原文source_textによる全範囲対応','sayの生記号・英字の残存','データ正答・公式正答表・reveal・verdictの一致','通常本文の保護語・数値保持と標準肢の読み辞書照合','図の案内と表のfull読み・role順序・考える間の非挿入'],'warnings':[{'type':'scope','message':'文字台本の機械検査のみ。音声合成、ASR、動画検査、別モデル査読は未実施。'},{'type':'semantic_limit','message':'source_refの網羅は意味の正確さの証明ではない。歯式・図の要約・表のセル位置と意味は原本画像に基づき作成。機械検査だけで画像解釈の正しさを断定しない。'}],'results':results}
for name in ['check.json','check-log.json']:
    (HERE/name).write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({k:report[k] for k in ['status','question_count','passed_count','failure_count','errors']},ensure_ascii=False,indent=2))
raise SystemExit(bool(errors))
