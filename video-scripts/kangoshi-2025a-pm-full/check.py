#!/usr/bin/env python3
"""Read-only source comparison; writes only this unit's check.json.
Run: python video-scripts/kangoshi-2025a-pm-full/check.py
Use --git-dir to read the pinned objects from an alternate fetched repository.
"""
import argparse
from collections import Counter
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import subprocess

BASE = Path(__file__).resolve().parent
ROLES = set('title figure_notice prompt condition figure_overview choice ask reveal reason summary recap opening_note cta'.split())
TRANSFORMS = set('format label number_unit formula figure oral_reference oral_syntax'.split())
RAW = re.compile(r'[A-Za-z①-⑳⇒→←≦≧≤≥Ωγ＋－℃%％<>/\\=×÷_{}\[\]（）()〈〉]|\d\.\d')
PROTECTED = ['正しい','誤っている','適切','不適切','適当でない','妥当でない','該当しない','含まれない','できる','できない','しなければならない','してはならない','することができる','しなくてもよい','以上','超える','未満','以下','以前','以後','まで','から','のみ','限り','必ず','原則','例外','除く','ただし','全て','すべて','いずれか','少なくとも']

def numbers(text):
    text = text.replace('点', '.').replace(',', '').replace(' ', '').replace('\n', '')
    for i, char in enumerate('①②③④⑤⑥⑦⑧⑨⑩', 1):
        text = text.replace(char, str(i))
    return Counter(re.findall(r'\d+(?:\.\d+)?', text))

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--git-dir', type=Path)
    args = parser.parse_args()
    git = ['git'] + ([f'--git-dir={args.git_dir}'] if args.git_dir else [])
    def show(ref, path):
        return subprocess.check_output(git + ['show', f'{ref}:{path}'], cwd=BASE, text=True)
    manifest = json.loads((BASE / 'manifest.json').read_text())
    revision = manifest['source_revision']
    official_reference = json.loads((BASE / manifest['official_answer_reference']).read_text())
    official_answers = official_reference['answers']
    expected = {}
    for path in manifest['source_files']:
        for q in json.loads(show(revision, path)):
            if q['id'] in manifest['questionIds']:
                if q['id'] in expected:
                    raise ValueError(f'duplicate source question: {q["id"]}')
                expected[q['id']] = q
    units = json.loads(show(manifest['brief_revision'], 'ops/video/cloud-units.json'))
    unit = next(u for u in units[manifest['channel']] if u['unitId'] == manifest['unitId'])
    failures, warnings, results = [], [], []
    def fail(qid, code, message):
        failures.append({'question_id': qid, 'code': code, 'message': message})
    if manifest['questionIds'] != unit['questionIds']:
        fail('unit', 'order', 'manifest question order differs from cloud-units')
    if len(set(manifest['questionIds'])) != len(unit['questionIds']):
        fail('unit', 'question_ids', 'duplicate or missing manifest question IDs')
    for key in ['unitId', 'channel', 'questionIds', 'created_at', 'source_revision']:
        if not manifest.get(key): fail('unit', 'required', f'empty manifest {key}')
    actual_files = {f.stem for f in (BASE / 'reading').glob('*.json')}
    if actual_files != set(unit['questionIds']):
        fail('unit', 'files', 'reading file set does not match target unit')
    for qid in unit['questionIds']:
        start = len(failures)
        q = expected.get(qid)
        try:
            d = json.loads((BASE / 'reading' / f'{qid}.json').read_text())
            if q is None: raise ValueError('question not found at pinned source revision')
            for key in ['question_id','source_revision','source','original','ask','segments','explanations']:
                if not d.get(key): fail(qid, 'required', f'empty {key}')
            if d['question_id'] != qid or d['source_revision'] != revision:
                fail(qid, 'identity', 'ID or revision mismatch')
            for key, source_key in [('paper_url','sourcePdfUrl'),('answer_url','sourceAnswerUrl')]:
                if not d['source'].get(key) or d['source'][key] != q[source_key]:
                    fail(qid, 'source', f'{key} mismatch')
            labels = {k: str(i + 1) for i, k in enumerate(q['choices'])}
            answers = q['answer'] if isinstance(q['answer'], list) else [q['answer']]
            correct = [labels[a] for a in answers]
            official = str(q['officialAnswerNumber'])
            if official != ''.join(correct) or d['original']['answer_official_label'] != official or official_answers.get(qid) != official:
                fail(qid, 'answer', 'official label differs from question data')
            wanted_choices = [{'label_official': labels[k], 'text': v} for k,v in q['choices'].items()]
            if d['original']['prompt'] != q['question'] or d['original']['choices'] != wanted_choices:
                fail(qid, 'original', 'prompt or choices differ from pinned source')
            if not isinstance(d['original']['conditions'], list):
                fail(qid, 'required', 'conditions must be an array')
            for i, cond in enumerate(d['original']['conditions']):
                provenance = next((s for s in d.get('condition_sources',[]) if s['source_ref'] == f'conditions[{i}]'),None)
                if not provenance or cond not in expected[provenance['question_id']][provenance['field']]:
                    fail(qid, 'condition_source', 'linked condition not found in source question')
            for choice in d['original']['choices']:
                if not choice.get('label_official') or not choice.get('text'):
                    fail(qid, 'required', 'empty original choice')
            if not d['ask'].get('text') or d['ask'].get('direction') not in ['correct','incorrect','other'] or d['ask'].get('selection') not in ['one','all','count']:
                fail(qid, 'ask', 'invalid ask')
            if len(correct)>1 and (d['ask'].get('selection')!='count' or d['ask'].get('required_count')!=len(correct)):
                fail(qid, 'ask_count', 'selection count mismatch')
            refs, ids = set(), set()
            for s in d['segments']:
                for key in ['id','role','source_ref','say','transform_codes']:
                    if not s.get(key): fail(qid, 'required', f'empty segment {key}')
                if s['id'] in ids: fail(qid, 'segment_id', 'duplicate segment ID')
                ids.add(s['id'])
                if s['role'] in ['prompt','condition','choice','figure_overview']:
                    refs.add(s['source_ref'])
                if s['role'] not in ROLES or not set(s['transform_codes'])<=TRANSFORMS:
                    fail(qid, 'role', 'invalid role or transform code')
                raw = RAW.findall(s['say'])
                if raw: fail(qid, 'raw_notation', f'{s["id"]}: {raw}')
                if s['role'] != 'figure_notice' and re.search(r'この図|ここを見|下の表|こちらを|ご覧ください',s['say']):
                    fail(qid, 'screen_dependency', s['id'])
                if re.search(r'3秒|三秒|考える時間',s['say']):
                    fail(qid, 'kit_pause', 'thinking pause must be supplied by kit')
            needed = {'prompt'} | {f'choices[{i+1}]' for i in range(len(labels))} | {f'conditions[{i}]' for i in range(len(d['original']['conditions']))}
            if not needed<=refs: fail(qid, 'coverage', f'missing refs: {sorted(needed-refs)}')
            # Confirm full numeric content and protected words in the prompt itself.
            spoken = ''.join(s['say'] for s in d['segments'] if s['role']=='prompt')
            original_compact = re.sub(r'\s+', '', q['question']).replace('〜', 'から').replace('～', 'から')
            if numbers(spoken) != numbers(original_compact):
                fail(qid, 'prompt_numbers', f'{numbers(original_compact)} != {numbers(spoken)}')
            for word in PROTECTED:
                if original_compact.count(word) != spoken.count(word):
                    fail(qid, 'protected_word', word)
            choices = [s for s in d['segments'] if s['role']=='choice']
            if [s.get('choice_label') for s in choices] != list(labels.values()):
                fail(qid, 'choice_order', 'spoken choices missing or out of order')
            for s, c in zip(choices, wanted_choices):
                if not s['say'].startswith(c['label_official']+'番。'):
                    fail(qid, 'spoken_choice_label', s['id'])
                choice_say = s['say'].split('番。',1)[-1]
                if numbers(c['text']) - numbers(choice_say):
                    fail(qid, 'choice_numbers', s['id'])
                for word in PROTECTED:
                    if re.sub(r'\s+','',c['text']).count(word)>choice_say.count(word):
                        fail(qid, 'protected_choice_word', s['id']+':'+word)
            reveal = [s for s in d['segments'] if s['role']=='reveal']
            prefix = '正解は'+'と'.join(x+'番' for x in correct)+'。'
            if len(reveal)!=1 or reveal[0].get('choice_label')!=official or not reveal[0]['say'].startswith(prefix):
                fail(qid, 'spoken_answer', 'reveal differs from official answer')
            if len(reveal)==1:
                compact = lambda text: re.sub(r'[、。「」\s]', '', text)
                for choice in choices:
                    if choice['choice_label'] in correct:
                        content = choice['say'].split('番。',1)[-1].split('。',1)[0]
                        if compact(content) not in compact(reveal[0]['say']):
                            fail(qid, 'reveal_content', 'correct choice text not present in reveal')
            if {e['choice_label'] for e in d['explanations']} != set(labels.values()):
                fail(qid, 'explanation_coverage', 'explanation entry missing')
            for e in d['explanations']:
                for key in ['choice_label','verdict','judgement_span','reason_mode','covered_by']:
                    if not e.get(key): fail(qid, 'required', f'empty explanation {key}')
                if 'error_span' not in e: fail(qid, 'required', 'missing error_span')
                if e['reason_mode'] not in ['detailed','brief','omitted_trivial'] or e['covered_by'] not in ids:
                    fail(qid, 'reason', 'invalid mode or covered_by')
                verdict = 'correct' if e['choice_label'] in correct else 'incorrect'
                if e['verdict'] != verdict: fail(qid, 'verdict', 'verdict differs from official label')
                original_choice = wanted_choices[int(e['choice_label'])-1]['text']
                if e['judgement_span'] not in original_choice:
                    fail(qid, 'judgement_span', 'span not in original choice')
            roles=[s['role'] for s in d['segments']]
            for role in ['title','prompt','choice','ask','reveal','reason','summary']:
                if role not in roles: fail(qid, 'flow', f'missing role {role}')
            if not max(i for i,x in enumerate(roles) if x=='choice') < roles.index('ask') < roles.index('reveal') < roles.index('reason') < roles.index('summary'):
                warnings.append({'question_id':qid,'code':'flow','message':'role order'})
            if q.get('hasImage'):
                notice=next((s['say'] for s in d['segments'] if s['role']=='figure_notice'),None)
                if notice!='次は図の問題です。画面を見られる方は図をご覧ください。' or 'figure_overview' not in roles or not d.get('figures'):
                    fail(qid, 'figure', 'missing or incorrect figure notice/overview')
                for figure in d.get('figures',[]):
                    if figure['kind'] in ['table','formula'] and figure['audio_mode']!='full':
                        fail(qid, 'table_audio', 'tables/formulae must be full')
                if not all(f['id'] in refs for f in d.get('figures',[])):
                    fail(qid, 'figure_ref', 'missing figure reference')
            results.append({'question_id':qid,'status':'pass' if len(failures)==start else 'fail','prompt_and_choice_refs_covered':needed<=refs,'answer_official_label':official,'segments':len(d['segments'])})
        except (OSError,ValueError,KeyError,TypeError,IndexError) as exc:
            fail(qid, 'invalid_file', str(exc))
            results.append({'question_id':qid,'status':'fail'})
    warnings.append({'question_id':'kangoshi-2025-annual-pm-q77','code':'official_diagram_discrepancy','message':'公式正答4を保持。原図の第一減数分裂は3。原データの注記を解説で読み上げる。'})
    report={'unitId':manifest['unitId'],'checked_at':datetime.now(timezone.utc).isoformat(),'source_revision':revision,'brief_revision':manifest['brief_revision'],'scope':'台本JSONの静的検査。音声・映像・別モデル査読は対象外。','status':'pass' if not failures else 'fail','question_count':len(unit['questionIds']),'passed':sum(r['status']=='pass' for r in results),'failed':len(failures),'warning_count':len(warnings),'checks':['required_fields','pinned_source_equality','source_ref_coverage','raw_notation','prompt_numbers_and_protected_words','choice_order_labels_numbers','official_answer_pdf_and_data_and_verdicts','figure_notice_and_audio_mode','role_order'],'failures':failures,'warnings':warnings,'results':results,'not_performed':['音声合成後の無音・ASR・音量検査','VOICEVOX query照合','F-1〜F-3の別モデル査読','解説全主張についての一次資料との独立した網羅照合']}
    (BASE/'check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({k:report[k] for k in ['status','question_count','passed','failed','warning_count']},ensure_ascii=False))
    for f in failures:print(json.dumps(f,ensure_ascii=False))
    raise SystemExit(1 if failures else 0)

if __name__=='__main__': main()
