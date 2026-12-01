#!/usr/bin/env python3
"""台本だけの検査。実行: python video-scripts/kankoji2-2026e-gakka-full/check.py

原文はmanifestに固定されたGitリビジョンから毎回読み直す。
音声・ASR・映像の検査や、意味に関する別モデルの査読を実施したとは扱わない。
"""
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import unicodedata
from collections import Counter
from datetime import datetime, timezone

BASE = Path(__file__).resolve().parent
ROOT = BASE.parent.parent
REVISION_BASELINE = "b8dec90a0f5a4827b7d5310843a4f2707a8fa932"
OFFICIAL_ANSWERS = tuple((int(n),) for n in "313241243243442142141412321132144331422321433123") + ((2, 4), (1, 4), (2, 3), (1, 3))
ROLES = {'title','figure_notice','prompt','condition','figure_overview','choice','ask','reveal','reason','summary','recap','opening_note','cta'}
TRANSFORMS = {'format','label','number_unit','formula','figure','oral_reference','oral_syntax'}
RAW = re.compile(r'[A-Za-zＡ-Ｚａ-ｚ\u2190-\u22ff\u2460-\u24ff\u2070-\u209fΩρ×÷＝≒℃°%％/\\―−－～\[\]［］]|(?<=\d)\.(?=\d)')
PROTECTED = re.compile(r'適当でない|適当な|誤っている|該当しない|関係のない|定められていない|正しい|できない|できる|しなければならない|してはならない|以上|超える|未満|以下|のみ|限り|必ず|原則|例外|除く|ただし|全て|いずれか|少なくとも')


def numbers(s):
    # 丸数字も通常の番号に正規化し、小数点の「点」読みを数値に戻す。
    s = s.replace('m³', '立方メートル').replace('m²', '平方メートル')
    s = s.replace('1キロワット時当たり', 'キロワット時当たり')
    s = unicodedata.normalize('NFKC', s)
    s = re.sub(r'(?<=\d)点(?=\d)', '.', s)
    return re.findall(r'\d+(?:\.\d+)?', s)


def check():
    errors, warnings, results = [], [], []
    manifest = json.loads((BASE/'manifest.json').read_text())
    def require(ok, code, detail, local=None):
        if not ok:
            item = {'code': code, 'detail': detail}
            errors.append(item)
            if local is not None:
                local.append(item)
    for key in ['unitId','channel','questionIds','created_at','source_revision']:
        require(bool(manifest.get(key)), 'manifest_required', key)
    sha = manifest['source_revision']
    data = json.loads(subprocess.check_output(['git','show',f'{sha}:{manifest["source_data_path"]}'],cwd=ROOT,text=True))
    units = json.loads(subprocess.check_output(['git','show',f'{manifest["brief_revision"]}:ops/video/cloud-units.json'],cwd=ROOT,text=True))
    unit = next(u for group in units.values() for u in group if u['unitId']==manifest['unitId'])
    require(manifest['questionIds']==unit['questionIds'], 'manifest_order', 'cloud-units.json の収録順')
    require(manifest['channel']==unit['channelHandle'], 'manifest_channel', 'チャンネルの一致')
    expected = {f'{qid}.json' for qid in manifest['questionIds']}
    require({p.name for p in (BASE/'reading').glob('*.json')}==expected,'file_set','欠番・余分な問ファイル')
    for qid,q in zip(manifest['questionIds'],data['questions']):
        local=[]
        p=BASE/'reading'/f'{qid}.json'
        try:
            d=json.loads(p.read_text())
        except (OSError,ValueError) as exc:
            require(False,'json',f'{qid}: {exc}',local)
            results.append({'question_id':qid,'passed':False,'errors':local})
            continue
        for key in ['question_id','source_revision','source','original','ask','segments','explanations']:
            require(bool(d.get(key)),'required',f'{qid}: {key}',local)
        require(d['question_id']==qid and d['source_revision']==sha,'revision',qid,local)
        for k,src in [('paper_url','questionUrl'),('answer_url','answerUrl')]:
            require(d['source'].get(k)==data[src],'source_url',f'{qid}: {k}',local)
        require(bool(d['source'].get('law_reference_date')),'law_reference_date',qid,local)
        orig=d['original'];segs=d['segments'];labels=[str(i) for i in range(1,len(q['choices'])+1)]
        require(orig.get('prompt')==q['question'],'original_prompt',qid,local)
        require('conditions' in orig and isinstance(orig['conditions'],list),'conditions',qid,local)
        require(orig['choices']==[{'label_official':i,'text':c} for i,c in zip(labels,q['choices'])],'original_choices',qid,local)
        answer='、'.join(map(str,q['officialAnswerNumbers']))
        require(orig.get('answer_official_label')==answer,'official_answer',qid,local)
        for key in ['text','direction','selection']:
            require(bool(d['ask'].get(key)),'ask_required',f'{qid}: {key}',local)
        require(d['ask']['direction'] in {'correct','incorrect','other'} and d['ask']['selection'] in {'one','all','count'},'ask_enum',qid,local)
        require(d['ask']['required_selections']==q['requiredSelections'],'selection_count',qid,local)
        ids=[s.get('id') for s in segs]
        require(len(set(ids))==len(ids),'segment_ids',qid,local)
        for s in segs:
            for key in ['id','role','source_ref','say']:
                require(isinstance(s.get(key),str) and bool(s[key].strip()),'segment_required',f'{qid}: {s.get("id")}: {key}',local)
            require('choice_label' in s and isinstance(s.get('transform_codes'),list) and bool(s['transform_codes']),'segment_fields',f'{qid}: {s["id"]}',local)
            require(s['role'] in ROLES and set(s['transform_codes'])<=TRANSFORMS,'segment_enum',f'{qid}: {s["id"]}',local)
            bad=RAW.findall(s['say'])
            require(not bad,'raw_symbols',f'{qid}: {s["id"]}: {bad}',local)
        prompt_segs=[s for s in segs if s['role'] in {'prompt','condition'} and s['source_ref']=='prompt']
        # source_refが付くだけで本文が空疎になるのを防ぐ補助検査。
        require(bool(prompt_segs),'source_coverage',f'{qid}: prompt',local)
        require(''.join(s.get('source_span','') for s in prompt_segs)==q['question'],'source_spans',qid,local)
        choices=[s for s in segs if s['role']=='choice']
        require([s['choice_label'] for s in choices]==labels,'choice_order',qid,local)
        for i,c in zip(labels,q['choices']):
            corresponding=[s for s in choices if s['source_ref']==f'choices[{i}]' and s['choice_label']==i]
            require(len(corresponding)==1,'source_coverage',f'{qid}: choices[{i}]',local)
            if not corresponding:
                continue
            say=corresponding[0]['say']
            require(say.startswith(f'{i}番。'),'spoken_label',f'{qid}: {i}',local)
            body=say.removeprefix(f'{i}番。')
            require(numbers(c)==numbers(body),'numbers',f'{qid}: choice {i}',local)
            require(Counter(PROTECTED.findall(c))==Counter(PROTECTED.findall(body)),'protected',f'{qid}: choice {i}',local)
        prompt_say=''.join(s['say'] for s in prompt_segs)
        require(numbers(q['question'])==numbers(prompt_say),'numbers',f'{qid}: prompt',local)
        require(Counter(PROTECTED.findall(q['question']))==Counter(PROTECTED.findall(prompt_say)),'protected',f'{qid}: prompt',local)
        for i,c in enumerate(orig['conditions']):
            require(any(s['source_ref']==f'conditions[{i}]' for s in segs),'condition_coverage',qid,local)
        roles=[s['role'] for s in segs]
        require(roles.count('ask')==1 and roles.count('reveal')==1,'ask_reveal_count',qid,local)
        reveal=next(s for s in segs if s['role']=='reveal')
        require(reveal['choice_label']==answer,'reveal_label',qid,local)
        require(reveal['say'].startswith('正解は'+'と'.join(f'{a}番' for a in q['officialAnswerNumbers'])+'。'),'reveal_say',qid,local)
        aidx=roles.index('ask');ridx=roles.index('reveal')
        require(all(i<aidx for i,r in enumerate(roles) if r=='choice') and aidx<ridx,'role_order',qid,local)
        require(not any(r in {'reason','summary'} for r in roles[:ridx]),'pre_reveal_reason',qid,local)
        require(not any(r in {'prompt','condition','choice','ask'} for r in roles[ridx+1:]),'post_reveal_prompt',qid,local)
        require(all(s['role']!='opening_note' or q['number']==1 for s in segs),'opening_position',qid,local)
        require(all(s['role']!='cta' or q['number']==52 for s in segs),'cta_position',qid,local)
        if q.get('imageUrl'):
            require(any(s['role']=='figure_notice' and s['say']=='次は図の問題です。画面を見られる方は図をご覧ください。' for s in segs),'figure_notice',qid,local)
            require(any(s['role']=='figure_overview' and s['say'] for s in segs),'figure_overview',qid,local)
            require(bool(d.get('figures')),'figures_required',qid,local)
            for f in d['figures']:
                require(any(s['source_ref']==f['id'] and s['role']=='figure_overview' for s in segs),'figure_coverage',qid,local)
                require(f['kind']=='diagram' and f['audio_mode']=='overview','figure_mode',qid,local)
        for s in segs:
            if s['role']!='figure_notice':
                require(not re.search(r'この図|ここを見て|こちら|下図|下の表|ご覧ください',s['say']),'screen_reference',f'{qid}: {s["id"]}',local)
            require(not re.search(r'3秒|三秒|考える時間|シンキングタイム',s['say']),'pause_not_spoken',f'{qid}: {s["id"]}',local)
        require([e['choice_label'] for e in d['explanations']]==labels,'explanation_labels',qid,local)
        for e in d['explanations']:
            for key in ['choice_label','verdict','judgement_span','reason_mode','covered_by']:
                require(bool(e.get(key)),'explanation_required',f'{qid}: {key}',local)
            require('error_span' in e,'error_span_field',qid,local)
            i=int(e['choice_label']);is_answer=i in q['officialAnswerNumbers']
            verdict=('incorrect' if is_answer else 'correct') if d['ask']['direction']=='incorrect' else ('correct' if is_answer else 'incorrect')
            require(e['verdict']==verdict and e['is_official_answer']==is_answer,'verdict',f'{qid}: {i}',local)
            require(e['judgement_span'] in q['choices'][i-1],'judgement_span',f'{qid}: {i}',local)
            require(e['error_span'] is None or e['error_span'] in q['choices'][i-1],'error_span',f'{qid}: {i}',local)
            require(e['reason_mode'] in {'detailed','brief','omitted_trivial'} and all(x in ids for x in e['covered_by']),'reason_links',f'{qid}: {i}',local)
        prior = json.loads(subprocess.check_output(
            ['git','show',f'{REVISION_BASELINE}:{p.relative_to(ROOT).as_posix()}'],cwd=ROOT,text=True))
        editable_roles = {'reveal','reason','summary'}
        def protected(doc):
            return {key: ([dict(s,say=None) if s['role'] in editable_roles else s for s in value]
                          if key == 'segments' else value)
                    for key,value in doc.items() if key not in {'explanations','visuals','imageUrls'}}

        require(protected(d) == protected(prior),'protected_reading',qid,local)
        unchanged = [a['id'] for a,b in zip(segs,prior['segments']) if a['role'] in editable_roles and a['say'] == b['say']]
        require(not unchanged,'post_answer_revised',f'{qid}: {unchanged}',local)
        require(tuple(q['officialAnswerNumbers']) == OFFICIAL_ANSWERS[q['number']-1],'official_pdf_answer',qid,local)
        images = [q['imageUrl']] if q.get('imageUrl') else []
        require(d.get('imageUrls',[]) == images and all((ROOT/'public'/img.lstrip('/')).is_file() for img in images),
                'official_image_available',qid,local)
        visual_roles = {s['id'] for s in segs if s['role'] in {'reason','summary','recap'}}
        used = set()
        for slide in d.get('visuals',[]):
            targets = slide['after_segment']
            targets = set(targets if isinstance(targets,list) else [targets])
            require(targets and targets <= visual_roles and used.isdisjoint(targets)
                    and 1 <= len(slide['rows']) <= 4 and all(len(row) >= 2 and all(row) for row in slide['rows']),
                    'visual_structure',qid,local)
            used.update(targets)
        if q['number'] in {2,13,25,30}:
            require(any(s.get('pinned_numbers') for s in d.get('visuals',[])),'calculation_pins',qid,local)
        results.append({'question_id':qid,'passed':not local,'segments':len(segs),'source_refs_covered':['prompt']+[f'choices[{i}]' for i in labels], 'official_answer_label':answer,'errors':local})
    warnings.append({'code':'law_reference_date_unconfirmed','detail':'法令の基準日は未確認。公表年からの推定はしていない。冒頭で一度案内。'})
    warnings.append({'code':'scope','detail':'台本JSONの検査のみ。意味の完全一致、解説の全事実の正確性、別モデル査読、音声・ASR・動画の合格はこの検査では保証しない。'})
    files=[BASE/'manifest.json']+sorted((BASE/'reading').glob('*.json'))
    report={'unitId':manifest['unitId'],'checked_at':datetime.now(timezone.utc).isoformat(),'source_revision':sha,'brief_revision':manifest['brief_revision'],'status':'pass' if not errors else 'fail','question_count':len(results),'passed_questions':sum(x['passed'] for x in results),'failure_count':len(errors),'warning_count':len(warnings),'checks':['required_fields','source_revision_and_original','manifest_question_order','source_ref_coverage','prompt_source_spans','protected_words_and_numbers','raw_symbols_in_say','official_answer_labels_and_verdicts','role_order','figure_notice_and_overview','screen_reference','pause_not_spoken'],'errors':errors,'warnings':warnings,'files':[{'path':str(p.relative_to(BASE)),'sha256':hashlib.sha256(p.read_bytes()).hexdigest()} for p in files],'questions':results}
    report.update(revision_baseline=REVISION_BASELINE, official_answer_pdf_sha256=manifest['official_answer_pdf_sha256'])
    report['checks'].extend(['protected_reading','post_answer_revised','official_pdf_answer','official_image_available',
                             'visual_structure','calculation_pins'])
    (BASE/'check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({k:report[k] for k in ['status','question_count','passed_questions','failure_count','warning_count']},ensure_ascii=False))
    for e in errors:print(json.dumps(e,ensure_ascii=False))
    return 1 if errors else 0


if __name__=='__main__':
    sys.exit(check())
