#!/usr/bin/env python3
"""Static script checks against pinned origin/main data and the unit brief.
Run from any directory: python video-scripts/kangoshi-2025a-am-full/check.py
Only check.json is written. Empty choices are valid for the numeric question;
empty conditions and null error_span for a correct choice are also intentional.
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
RAW = re.compile(r'[A-Za-zͰ-Ͽ①-⑳⇒→←≦≧≤≥Ωγ＋－℃%％<>/\\=×÷_{}\[\]（）()〈〉]|\d\.\d')
PROTECTED = '正しい 誤っている 適切 不適切 適当でない 妥当でない 該当しない 含まれない できる できない しなければならない してはならない することができる しなくてもよい 以上 超える 未満 以下 以前 以後 まで から のみ 限り 必ず 原則 例外 除く ただし 全て すべて いずれか 少なくとも'.split()
TITLE_BANNED = re.compile(r'区別|比較|読む|読み方|考える|選ぶ|選べ|当てはまらない|あてはまらない|正解|正答|誤っている|適切なもの|正しいもの|一つ選|ひとつ選|解き方')

def compact(text):
    return re.sub(r'\s+', '', text)

def numbers(text, source=False):
    # The digits in a technical abbreviation are names, not measured values.
    if source:
        text = re.sub(r'SpO2|CO2|HbA1c|FEV1%|(?<=m)2', '', text)
    text = text.replace('点', '.').replace(',', '')
    return Counter(re.findall(r'\d+(?:\.\d+)?', compact(text)))

def run(base=BASE):
    manifest = json.loads((base/'manifest.json').read_text())
    revision = manifest['source_revision']
    def show(rev, path):
        return json.loads(subprocess.check_output(['git','show',f'{rev}:{path}'], cwd=BASE, text=True))
    units = show(manifest['brief_revision'], 'ops/video/cloud-units.json')
    unit = next(u for u in units[manifest['channel']] if u['unitId']==manifest['unitId'])
    expected = {}
    for path in manifest['source_files']:
        for q in show(revision, path):
            if q['id'] in unit['questionIds']:
                if q['id'] in expected: raise ValueError('duplicate source question '+q['id'])
                expected[q['id']] = q
    official = json.loads((base/'official-answer-reference.json').read_text())['answers']
    failures, warnings, results = [], [], []
    def fail(qid, code, message):
        failures.append({'question_id':qid, 'code':code, 'message':message})
    for key in ['unitId','channel','questionIds','created_at','source_revision']:
        if not manifest.get(key): fail('unit','required',key)
    datetime.fromisoformat(manifest['created_at'])
    if manifest['questionIds'] != unit['questionIds']:
        fail('unit','question_order','manifest differs from brief')
    if {p.stem for p in (base/'reading').glob('*.json')} != set(unit['questionIds']):
        fail('unit','question_files','missing or unexpected reading file')
    for qid in unit['questionIds']:
        start = len(failures)
        try:
            q=expected[qid];d=json.loads((base/'reading'/f'{qid}.json').read_text())
            n=q['qNumber'];numeric=q.get('type')=='numeric'
            for key in ['question_id','source_revision','source','original','ask','segments','explanations']:
                if not d.get(key): fail(qid,'required',key)
            if d['question_id']!=qid or d['source_revision']!=revision:
                fail(qid,'identity','ID or revision differs')
            for key,source_key in [('paper_url','sourcePdfUrl'),('answer_url','sourceAnswerUrl')]:
                if d['source'].get(key)!=q[source_key]: fail(qid,'source_url',key)
            keys=list(q.get('choices',{}));labels={k:str(i+1) for i,k in enumerate(keys)}
            source_answers=q['answer'] if isinstance(q['answer'],list) else [q['answer']]
            correct=[labels[a] for a in source_answers] if not numeric else ['42']
            answer=q.get('officialAnswerNumber') or 'または'.join(correct)
            if d['original']['answer_official_label']!=answer or official.get(qid)!=answer:
                fail(qid,'answer','data, official PDF and original label differ')
            wanted=[{'label_official':labels[k],'text':v} for k,v in q.get('choices',{}).items()]
            if d['original']['prompt']!=q['question'] or d['original']['choices']!=wanted:
                fail(qid,'original_equality','prompt/choices differ from pinned data')
            if d['original']['conditions']!=[]:
                fail(qid,'conditions','source has no separate conditions')
            ask=d['ask']
            if not ask.get('text') or ask.get('direction') not in ['correct','incorrect','other'] or ask.get('selection') not in ['one','all','count']:
                fail(qid,'ask_schema','invalid ask')
            if len(ask['text'])>60:fail(qid,'ask_length',str(len(ask['text'])))
            if len(correct)>1 and n!=80:
                if ask.get('selection')!='count' or ask.get('required_count')!=len(correct):fail(qid,'ask_count','incorrect selection count')
            if n==80 and (ask.get('selection')!='one' or ask.get('required_count')!=1 or ask.get('accepted_labels')!=['4','5']):
                fail(qid,'alternative_answer','must accept either 4 or 5 with one selection')
            ss=d['segments'];roles=[s['role'] for s in ss];ids=set();refs=set()
            for s in ss:
                for key in ['id','role','source_ref','say','transform_codes']:
                    if not s.get(key):fail(qid,'required_segment',s.get('id','?')+':'+key)
                if s['id'] in ids:fail(qid,'segment_id','duplicate')
                ids.add(s['id'])
                if s['role'] not in ROLES or not set(s['transform_codes'])<=TRANSFORMS:fail(qid,'segment_schema',s['id'])
                if s['role'] in ['prompt','condition','choice','figure_overview']:refs.add(s['source_ref'])
                if RAW.search(s['say']):fail(qid,'raw_notation',s['id']+':'+str(RAW.findall(s['say'])))
                if s['role']!='figure_notice' and re.search(r'この図|ここを見|下の表|こちらを|ご覧ください',s['say']):fail(qid,'screen_dependency',s['id'])
                if re.search(r'3秒|三秒|考える時間',s['say']):fail(qid,'kit_pause',s['id'])
            needed={'prompt'}|{f'choices[{c["label_official"]}]' for c in wanted}
            if not needed<=refs:fail(qid,'source_ref_coverage',str(needed-refs))
            titles=[s for s in ss if s['role']=='title']
            if len(titles)!=1:
                fail(qid,'title_format','exactly one title required')
            else:
                match=re.fullmatch(r'問'+str(n)+r'。([^。]+)。',titles[0]['say'])
                if not match:fail(qid,'title_format',titles[0]['say'])
                else:
                    topic=match[1]
                    if len(topic)>20:fail(qid,'title_topic_length',str(len(topic)))
                    if TITLE_BANNED.search(topic):fail(qid,'title_banned_phrase',topic)
                    if any(compact(c['text']).rstrip('。')==topic for c in wanted):fail(qid,'title_answer_hint',topic)
            ask_ss=[s for s in ss if s['role']=='ask']
            if len(ask_ss)!=1 or ask_ss[0]['say']!=ask['text']:fail(qid,'ask_spoken','ask text differs from segment')
            spoken=''.join(s['say'] for s in ss if s['role']=='prompt')
            original=compact(q['question']).replace('～','から').replace('〜','から')
            if numbers(original,True)!=numbers(spoken):fail(qid,'prompt_numbers',str(numbers(original,True)-numbers(spoken))+' / '+str(numbers(spoken)-numbers(original,True)))
            for w in PROTECTED:
                if original.count(w)!=spoken.count(w):fail(qid,'prompt_protected_word',w)
            choices=[s for s in ss if s['role']=='choice']
            if [s.get('choice_label') for s in choices]!=list(labels.values()):fail(qid,'choice_order','missing/out of order')
            for s,c in zip(choices,wanted):
                label=c['label_official'];prefix=label+'番。'
                if not s['say'].startswith(prefix) or s['source_ref']!=f'choices[{label}]':fail(qid,'choice_label',s['id'])
                content=s['say'][len(prefix):]
                if n not in [13,63]:
                    if numbers(c['text'],True)!=numbers(content):fail(qid,'choice_numbers',s['id'])
                    for w in PROTECTED:
                        if compact(c['text']).replace('～','から').count(w)!=content.count(w):fail(qid,'choice_protected_word',s['id']+':'+w)
                else:
                    # Figure-only original choices are numbered, with parallel verbal labels.
                    if len(content)<3:fail(qid,'figure_choice_description',s['id'])
            reveal=[s for s in ss if s['role']=='reveal']
            prefix='正解は42滴毎分' if numeric else '正解は4番または5番。' if n==80 else '正解は'+'と'.join(a+'番' for a in correct)+'。'
            if len(reveal)!=1 or reveal[0].get('choice_label')!=answer or not reveal[0]['say'].startswith(prefix):fail(qid,'reveal_label','incorrect spoken answer')
            for c in choices:
                if c['choice_label'] in correct and n!=80:
                    content=c['say'].split('番。',1)[1].rstrip('。')
                    if content not in reveal[0]['say']:fail(qid,'reveal_content',c['id'])
            if {e['choice_label'] for e in d['explanations']}!=set(labels.values() if not numeric else ['42']):fail(qid,'explanation_coverage','missing/extra entry')
            for e in d['explanations']:
                for key in ['choice_label','verdict','judgement_span','reason_mode','covered_by']:
                    if not e.get(key):fail(qid,'required_explanation',key)
                if 'error_span' not in e:fail(qid,'required_explanation','error_span')
                if e['reason_mode'] not in ['detailed','brief','omitted_trivial'] or e['covered_by'] not in ids:fail(qid,'reason_schema',e['choice_label'])
                if e['verdict']!=('correct' if e['choice_label'] in correct else 'incorrect'):fail(qid,'verdict',e['choice_label'])
                target=q['question'] if numeric else q['choices'][keys[int(e['choice_label'])-1]]
                if e['judgement_span'] not in target:fail(qid,'judgement_span',e['choice_label'])
                if e['error_span'] is not None and e['error_span'] not in target:fail(qid,'error_span',e['choice_label'])
                coverage=next((s for s in ss if s['id']==e['covered_by']),{})
                if coverage.get('role')!='reason':fail(qid,'covered_by','must point to spoken reason')
            required=['title','prompt','ask','reveal','reason','summary']+([] if numeric else ['choice'])
            for role in required:
                if role not in roles:fail(qid,'role_missing',role)
            if not roles.index('title')<roles.index('prompt')<roles.index('ask')<roles.index('reveal')<roles.index('reason')<roles.index('summary'):fail(qid,'role_order','invalid flow')
            if choices and not max(i for i,r in enumerate(roles) if r=='choice')<roles.index('ask'):fail(qid,'role_order','choices must precede ask')
            if n in [13,16,22,34,63]:
                notice=next((s['say'] for s in ss if s['role']=='figure_notice'),None)
                if notice!='次は図の問題です。画面を見られる方は図をご覧ください。' or 'figure_overview' not in roles or not d.get('figures'):fail(qid,'figure','missing notice/overview')
                if roles.index('figure_notice')!=roles.index('title')+1:fail(qid,'figure_order','notice must follow title')
                for f in d.get('figures',[]):
                    if f['id'] not in refs:fail(qid,'figure_ref',f['id'])
                    if f['kind'] in ['table','formula'] and f['audio_mode']!='full':fail(qid,'figure_audio','table/formula must be full')
            results.append({'question_id':qid,'status':'pass' if len(failures)==start else 'fail','source_ref_coverage':needed<=refs,'answer_official_label':answer,'title_topic_length':len(titles[0]['say'].split('。')[1]),'ask_length':len(ask['text']),'segments':len(ss)})
        except (OSError,ValueError,KeyError,TypeError,IndexError) as exc:
            fail(qid,'invalid_file',str(exc));results.append({'question_id':qid,'status':'fail'})
    for n,message in [(29,'原文の「確定診断」とDダイマー単独の臨床的限界を解説で区別。公式正答1を保持。'),(80,'4または5のいずれか一つで正答。複数選択問題とは扱わない。'),(88,'公式正答2・5を保持。毛様体筋萎縮を単独の確立原因とは断定しない。'),(90,'数値記入式のためchoicesは空配列。数値解答42の説明を一件記録。'),(103,'公式正答2を保持。臨床判定表との未解決の対応を短く注記。')]:
        warnings.append({'question_id':f'kangoshi-2025-annual-am-q{n}','code':'source_note','message':message})
    report={'unitId':manifest['unitId'],'checked_at':datetime.now(timezone.utc).isoformat(),'source_revision':revision,'brief_revision':manifest['brief_revision'],'status':'pass' if not failures else 'fail','question_count':len(unit['questionIds']),'passed':sum(r['status']=='pass' for r in results),'failed':len(failures),'warning_count':len(warnings),'checks':['required_fields','pinned_original_and_source_urls','unit_question_order_and_files','prompt_all_choices_source_ref_coverage','raw_symbols_and_latin','prompt_and_choice_numbers_and_protected_words','official_pdf_data_reveal_and_verdict_agreement','title_format_topic_20_chars_banned_phrases_and_literal_answer_hints','ask_60_chars_and_spoken_equality','figure_notice_overview_and_audio_mode','role_order_and_reason_links'],'failures':failures,'warnings':warnings,'results':results,'scope':'台本JSONの静的検査。titleの名詞句・ヒント性は形式と禁止語による補助検査。','not_performed':['音声合成とVOICEVOX query照合','合成後の無音・ASR・音量・映像検査','F-1〜F-3の別モデル査読','解説全主張についての一次資料との独立した網羅照合']}
    (base/'check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({k:report[k] for k in ['status','question_count','passed','failed','warning_count']},ensure_ascii=False))
    for f in failures: print(json.dumps(f,ensure_ascii=False))
    return report

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root',type=Path,default=BASE,help='Alternate script directory for negative fixture checks')
    args=parser.parse_args()
    raise SystemExit(0 if run(args.root)['status']=='pass' else 1)
