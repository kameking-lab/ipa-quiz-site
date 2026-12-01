#!/usr/bin/env python3
"""Check only this unit. Usage: python check_readings.py [--source-repo PATH].
Reads immutable Git revisions; writes check.json next to this script. No dependencies.
"""
import argparse
from collections import Counter
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import subprocess
import unicodedata

BASE = Path(__file__).resolve().parent
ROLES = {'title','figure_notice','prompt','condition','figure_overview','choice','ask','reveal','reason','summary','recap','opening_note','cta'}
TRANSFORMS = {'format','label','number_unit','formula','figure','oral_reference','oral_syntax'}
READ = dict(zip('ABCDEXYZ', ['エー','ビー','シー','ディー','イー','エックス','ワイ','ゼット']))
RAW = re.compile(r'[⇒→←↔⇔≦≧≤≥①-⑳⑴-⑽Ω×÷+＝=％%{}\[\]<>～〜~/\\_*#&|−-]|[A-Za-z]')

def load(path):
    return json.loads(path.read_text())

def git(repo, rev, path):
    return subprocess.check_output(['git','-C',str(repo),'show',rev+':'+path],text=True)

def canonical(text):
    """Strip presentation differences for a full source/readback comparison."""
    text = text.replace('OFF–JT','OFF-JT').replace('オフジェーティー','OFF-JT').replace('オージェーティー','OJT')
    for letter, reading in READ.items():
        text = text.replace(reading, letter)
    text = re.sub(r'\{\{([A-E])\}\}',r'空欄\1', text)
    text = unicodedata.normalize('NFKC',text)
    text = re.sub(r'番号(\d+)',r'\1',text)
    text = re.sub(r'第(\d+)(?:項目|点)',r'\1',text)
    text = re.sub(r'(?<=\d)点(?=\d)', '.',text)
    text = text.replace('次の文中のの部分','次の文中の空欄の部分')
    for old,new in [('掛ける','×'),('割る','÷'),('足す','+'),('イコール','='),('引く','−'),('パーセント','%'),('〜','から'),('～','から'),('~','から'),('かっこ閉じ',''),('かっこ','')]:
        text = text.replace(old,new)
    # Punctuation and layout carry no independent content in these prose sources.
    return re.sub(r'[\s、。，．,.「」『』【】〔〕〈〉《》（）()：:・︲–-]','',text)

def original_from(q):
    if 'stem' in q:
        shared=q['sharedWordBank'];banks=q['blankWordBanks']
        choices=([{'label_official':c['label'],'text':c['text']} for c in shared] if shared else
                 [{'label_official':b+c['label'],'text':c['text'],'blank_id':b,'option_label':c['label']} for b,bank in banks.items() for c in bank])
        answers={b['id']:next(c['label'] for c in (shared or banks[b['id']]) if c['id']==b['answerOptionId']) for b in q['blanks']}
        return {'prompt':q['stem'],'conditions':[],'choices':choices,'answer_official_label':answers}
    return {'prompt':q['question'],'conditions':[], 'choices':[{'label_official':a,'text':q['choices'][k]} for a,k in zip('ABCDE','アイウエオ')], 'answer_official_label':q['officialAnswerNumber']}

def main():
    ap=argparse.ArgumentParser(description=__doc__);ap.add_argument('--source-repo',type=Path,default=BASE.parents[1]);args=ap.parse_args()
    m=load(BASE/'manifest.json');errors=[];warnings=[];results=[];cache={}
    def getq(path):
        if path not in cache:
            data=json.loads(git(args.source_repo,m['source_revision'],path));found={}
            def walk(x):
                if isinstance(x,dict):
                    if 'id' in x: found[x['id']]=x
                    for v in x.values(): walk(v)
                elif isinstance(x,list):
                    for v in x: walk(v)
            walk(data);cache[path]=found
        return cache[path]
    def fail(qid,check,detail): errors.append({'question_id':qid,'check':check,'detail':detail})
    for path in BASE.rglob('*.json'):
        try: load(path)
        except Exception as e: fail(None,'json',str(path.relative_to(BASE))+': '+str(e))
    for field in ('unitId','channel','questionIds','created_at','source_revision'):
        if not m.get(field): fail(None,'required','manifest.'+field)
    if m['unitId'] != BASE.name or m['channel'] != '@kakomon-ai-money': fail(None,'scope','Wrong unit/channel')
    brief=json.loads(git(args.source_repo,m['brief_revision'],'ops/video/cloud-units.json'))
    expected=next(x for x in brief[m['channel']] if x['unitId']==m['unitId'])
    if expected['questionIds']!=m['questionIds']: fail(None,'order','questionIds differ from brief')
    paths={p.stem for p in (BASE/'reading').glob('*.json')}
    if paths!=set(m['questionIds']):fail(None,'coverage','Missing or unexpected reading file')
    for pos,qid in enumerate(m['questionIds']):
        start=len(errors)
        try: d=load(BASE/'reading'/(qid+'.json'))
        except Exception as e:fail(qid,'json',str(e));continue
        for field in ('question_id','source_revision','source','original','ask','segments','explanations'):
            if not d.get(field):fail(qid,'required',field)
        if d.get('question_id')!=qid or d.get('source_revision')!=m['source_revision']:fail(qid,'revision','ID/revision mismatch')
        for field in ('paper_url','answer_url','law_reference_date','data_path'):
            if not d['source'].get(field): fail(qid,'required','source.'+field)
        q=getq(d['source']['data_path'])[qid];orig=original_from(q)
        if d['original']!=orig:fail(qid,'original','Prompt/choices/answer differs from origin/main data')
        for field in ('prompt','choices','answer_official_label'):
            if not d['original'].get(field):fail(qid,'required','original.'+field)
        for c in d['original']['choices']:
            if not c.get('label_official') or not c.get('text'):fail(qid,'required','original.choices')
        if 'choices' in q:
            data_answers=q['answer'] if isinstance(q['answer'],list) else [q['answer']]
            mapped=['ABCDE'['アイウエオ'.index(a)] for a in data_answers]
            if mapped!=q['officialAnswerNumber'].split('/'):fail(qid,'answer','Data answer and officialAnswerNumber disagree')
        if d['source']['paper_url']!=q.get('sourcePdfUrl',q.get('sourceUrl')) or d['source']['answer_url']!=q.get('sourceAnswerUrl',q.get('officialAnswerUrl')):fail(qid,'source','Source URL mismatch')
        for field in ('text','direction','selection'):
            if not d['ask'].get(field):fail(qid,'required','ask.'+field)
        if d['ask']['direction'] not in ('correct','incorrect','other') or d['ask']['selection'] not in ('one','all','count'):fail(qid,'ask','Invalid direction/selection')
        ids={s.get('id') for s in d['segments']}
        reading_segments=[]
        for s in d['segments']:
            if s['role']=='reveal': break
            if s['role'] in ('prompt','condition','choice','figure_overview'): reading_segments.append(s)
        refs={s.get('source_ref') for s in reading_segments}
        if len(ids)!=len(d['segments']):fail(qid,'segments','Duplicate IDs')
        required={'prompt'}|{'choices['+c['label_official']+']' for c in orig['choices']}|{'conditions['+str(i)+']' for i in range(len(orig['conditions']))}
        if required-refs:fail(qid,'coverage','Missing source_ref: '+str(sorted(required-refs)))
        roles=[s['role'] for s in d['segments']]
        for role in ('title','prompt','choice','ask','reveal','reason','summary'):
            if role not in roles:fail(qid,'roles','Missing '+role)
        if roles.index('ask')<max(i for i,r in enumerate(roles) if r=='choice') or roles.index('reveal')<roles.index('ask') or roles.index('reason')<roles.index('reveal'): fail(qid,'order','Invalid question/reveal order')
        if 'opening_note' in roles and pos!=0:fail(qid,'roles','Opening outside first question')
        if 'cta' in roles and pos!=len(m['questionIds'])-1:fail(qid,'roles','CTA outside last question')
        for s in d['segments']:
            for field in ('id','role','source_ref','say'):
                if not isinstance(s.get(field),str) or not s[field].strip():fail(qid,'required',s.get('id','?')+'.'+field)
            if s['role'] not in ROLES:fail(qid,'roles',s['role'])
            if 'choice_label' not in s or 'transform_codes' not in s or not isinstance(s['transform_codes'],list) or set(s['transform_codes'])-TRANSFORMS:fail(qid,'required',s['id']+'.transform_codes/choice_label')
            raw=RAW.search(s['say'])
            if raw:fail(qid,'raw_symbol',s['id']+': '+raw.group())
            if re.search(r'この図|下の表|ここを見|こちらを見|赤いところ|草稿|packet|旧解説',s['say']):fail(qid,'screen_or_editorial',s['id'])
        # Source references alone cannot hide dropped paragraphs: compare actual full utterances.
        prompt=''.join(s['say'] for s in d['segments'] if s['role']=='prompt')
        if canonical(prompt)!=canonical(orig['prompt']):fail(qid,'prompt_readback','Full text differs beyond declared oral formatting')
        actual_labels=[s['choice_label'] for s in d['segments'] if s['role']=='choice']
        if actual_labels!=[c['label_official'] for c in orig['choices']]: fail(qid,'choice_order','Choice sequence differs')
        for c in orig['choices']:
            s=next(x for x in d['segments'] if x['role']=='choice' and x['choice_label']==c['label_official'])
            if s['source_ref']!='choices['+c['label_official']+']':fail(qid,'coverage','Choice source_ref does not match its label')
            if qid.endswith('gakka-q5'):
                values=re.findall(r'\d+',canonical(c['text']));spoken=re.findall(r'\d+',s['say'])
                if values!=spoken or '分子' not in s['say'] or '分母' not in s['say'] or '分子を分母で割ります' not in s['say']:fail(qid,'formula_readback',c['label_official'])
            elif not canonical(s['say']).endswith(canonical(c['text'])):fail(qid,'choice_readback',c['label_official'])
        reveal=next(s for s in d['segments'] if s['role']=='reveal');accepted=orig['answer_official_label']
        if isinstance(accepted,str):
            if reveal['choice_label']!=accepted:fail(qid,'answer','Reveal label mismatch')
            selected_text=''.join(c['text'] for c in orig['choices'] if c['label_official'] in accepted.split('/'))
            # A short reveal may omit detail, but may not introduce a different value.
            source_numbers=set(re.findall(r'\d+',canonical(orig['prompt']+selected_text)))
            reveal_numbers=set(re.findall(r'\d+',canonical(reveal['say'])))
            if reveal_numbers-source_numbers:fail(qid,'answer','Reveal contains numbers absent from the selected option')
            for a in accepted.split('/'):
                if READ[a] not in reveal['say']:fail(qid,'answer','Label missing in reveal')
            combo=any(x in orig['prompt'].split('。')[0] for x in ('組合','組み合'))
            direction=d['ask']['direction']
            for e in d['explanations']:
                correct=e['choice_label'] in accepted.split('/')
                verdict=('incorrect' if correct else 'correct') if direction=='incorrect' and not combo else ('correct' if correct else 'incorrect')
                if e['verdict']!=verdict:fail(qid,'verdict',e['choice_label'])
            if accepted=='D/E' and d.get('answer_policy',{}).get('required_selections')!=1:fail(qid,'answer_policy','D or E, one selection required')
        else:
            for b in q['blanks']:
                needle='空欄'+READ[b['id']]+'は番号'+str(b['answerOptionId'])
                if needle not in reveal['say'] or canonical(b['answerText']) not in canonical(reveal['say']):fail(qid,'answer',b['id'])
            for e in d['explanations']:
                expected_label=accepted[e['blank_id']]
                correct=e['choice_label'].endswith(expected_label)
                if e['verdict']!=('correct' if correct else 'incorrect'):fail(qid,'verdict',e['blank_id']+e['choice_label'])
        for e in d['explanations']:
            for field in ('choice_label','verdict','judgement_span','reason_mode','covered_by'):
                if not e.get(field):fail(qid,'required','explanations.'+field)
            if 'error_span' not in e: fail(qid,'required','explanations.error_span')
            if e['reason_mode'] not in ('detailed','brief','omitted_trivial') or not set(e['covered_by'])<=ids:fail(qid,'explanation','Bad reason_mode or covered_by')
        if {e['choice_label'] for e in d['explanations']}!={c['label_official'] for c in orig['choices']}:fail(qid,'explanations','Choice explanation missing')
        for e in d.get('evidence',[]):
            if not e.get('claim') or not e.get('source'):fail(qid,'evidence','Missing claim/source')
        diagrams=[f for f in d.get('figures',[]) if f['kind']=='diagram']
        if q.get('hasImage') or diagrams:
            if not any(s['role']=='figure_notice' and s['say']=='次は図の問題です。画面を見られる方は図をご覧ください。' for s in d['segments']) or 'figure_overview' not in roles:fail(qid,'figure','Missing notice/overview')
        results.append({'question_id':qid,'status':'passed' if len(errors)==start else 'failed','choice_count':len(orig['choices']),'source_refs_covered':sorted(required),'segments':len(d['segments'])})
    report={'unitId':m['unitId'],'checked_at':datetime.now(timezone.utc).isoformat(),'source_revision':m['source_revision'],'brief_revision':m['brief_revision'],'status':'passed' if not errors else 'failed','question_count':len(results),'failure_count':len(errors),'warning_count':len(warnings),'checks':['json_required_fields','source_prompt_and_choices_exact','source_ref_coverage','full_prompt_readback','full_choice_readback','raw_symbols','official_answer_labels','reveal_number_consistency','explanation_verdicts','segment_order','figure_notice'],'errors':errors,'warnings':warnings,'results':results,'scope':'Text scripts only; voice query, ASR, audio timing, BGM and rendered frames are outside this check.'}
    audit_path=BASE/'source-audit.json'
    if audit_path.exists():
        audit=load(audit_path)
        table=audit['official_answer_table'];rows=table['results']
        for row in rows:
            if not row['matched'] or row['expected']!=row['data_answer']:fail(row['question_id'],'official_pdf_answer','Mismatch with official answer PDF')
        if [r['question_id'] for r in rows]!=m['questionIds']:fail(None,'official_pdf_answer','Incomplete official table audit')
        for src in audit['sources']:
            if src['status']!=200:warnings.append({'check':'source_access','url':src['url'],'detail':src.get('detail',src['status'])})
        report['official_answer_pdf']={'sha256':table['sha256'],'matched_questions':sum(r['matched'] for r in rows),'source':table['source']}
        report['checks'].append('official_answer_pdf_table')
    report.update(status='passed' if not errors else 'failed',failure_count=len(errors),warning_count=len(warnings))
    (BASE/'check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({k:report[k] for k in ('status','question_count','failure_count','warning_count')},ensure_ascii=False))
    for e in errors:print(json.dumps(e,ensure_ascii=False))
    raise SystemExit(bool(errors))

if __name__=='__main__':main()
