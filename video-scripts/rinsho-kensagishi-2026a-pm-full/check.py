#!/usr/bin/env python3
"""Validate this unit against pinned git sources. Writes only sibling check.json.
Run from any directory: python3 video-scripts/rinsho-kensagishi-2026a-pm-full/check.py
This is a static script check, not an audio/ASR or independent medical review.
"""
from collections import Counter
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import subprocess

BASE = Path(__file__).resolve().parent
ROLES = set('title figure_notice prompt condition figure_overview choice ask reveal reason summary recap opening_note cta'.split())
CODES = set('format label number_unit formula figure oral_reference oral_syntax'.split())
RAW = re.compile(r'[A-Za-zＡ-Ｚａ-ｚ①-⑳⇒→←↔≦≧≤≥Ωα-ω＋－−℃%％<>/\\=×÷_{}\[\]（）()〈〉|;̄]|\d\.\d')
PROTECTED = ['正しい','誤っている','適切','不適切','適当でない','妥当でない','該当しない','含まれない','関与しない','できる','できない','しなければならない','してはならない','することができる','しなくてもよい','以上','超える','未満','以下','以前','以後','まで','から','のみ','限り','必ず','原則','例外','除く','ただし','全て','すべて','いずれか','少なくとも']
TITLE_BANNED = ['正解','解答','答え','選ぶ','選べ','当てはまらない','当てはまる','正しい','誤っている','誤り','一つ','二つ','どれか','ものを','区別する','比較する','読む','考える','見分ける','判断する','確認する','求める','選択する','整理する','学ぶ','解く']


def show(rev, path):
    return subprocess.check_output(['git', 'show', f'{rev}:{path}'], cwd=BASE, text=True)


def walk(value):
    if isinstance(value, dict):
        if 'id' in value and 'question' in value and 'choices' in value:
            yield value
        else:
            for child in value.values():
                yield from walk(child)
    elif isinstance(value, list):
        for child in value:
            yield from walk(child)


def compact(text):
    return re.sub(r'\s+', '', text)


def numbers(text):
    # Circled references and Roman factor/type labels are spoken as Japanese numbers.
    for a,b in [('Ⅷ','八'),('Ⅶ','七'),('Ⅸ','九'),('Ⅲ','三'),('Ⅱ','二'),('Ⅴ','五'),('Ⅰ','一')]:
        text = text.replace(a, b)
    text = text.replace('PIVKA-II','PIVKA-2')
    text = text.replace('ツー','2').replace('セブン','7').replace('スリー','3')
    text = re.sub(r'(?<=\d),(?=\d)', '', text).replace('点', '.')
    text = re.sub(r'\s+', '', text)
    return Counter(re.findall(r'\d+(?:\.\d+)?', text))


def main():
    manifest = json.loads((BASE/'manifest.json').read_text())
    revision = manifest['source_revision']
    units = json.loads(show(manifest['brief_revision'], 'ops/video/cloud-units.json'))
    unit = next(u for u in units[manifest['channel']] if u['unitId'] == manifest['unitId'])
    expected = {}
    for path in manifest['source_files']:
        for q in walk(json.loads(show(revision, path))):
            if q['id'] in unit['questionIds']:
                if q['id'] in expected:
                    raise ValueError('Duplicate source ID: '+q['id'])
                expected[q['id']] = q
    failures, warnings, results = [], [], []
    def require(condition, qid, code, detail):
        if not condition:
            failures.append({'question_id':qid, 'code':code, 'message':detail})
    for field in ['unitId','channel','questionIds','created_at','source_revision','brief_revision','source_files']:
        require(bool(manifest.get(field)), 'unit', 'required', field)
    require(manifest['questionIds']==unit['questionIds'], 'unit', 'manifest_order', 'questionIds order must equal cloud-units')
    require(set(expected)==set(unit['questionIds']), 'unit', 'source_ids', 'source question set mismatch')
    require({p.stem for p in (BASE/'reading').glob('*.json')}==set(unit['questionIds']), 'unit', 'file_set', 'reading files must exactly cover target IDs')
    for qid in unit['questionIds']:
        start = len(failures)
        try:
            q = expected[qid]
            d = json.loads((BASE/'reading'/f'{qid}.json').read_text())
            for field in ['question_id','source_revision','source','original','ask','segments','explanations']:
                require(bool(d.get(field)),qid,'required',field)
            require(d['question_id']==qid and d['source_revision']==revision,qid,'identity','ID/revision mismatch')
            for a,b in [('paper_url','sourcePdfUrl'),('answer_url','sourceAnswerUrl')]:
                require(bool(d['source'].get(a)) and d['source'][a]==q[b],qid,'source_url',a)
            labels = {k:str(i+1) for i,k in enumerate(q['choices'])}
            correct = [labels[x] for x in (q['answer'] if isinstance(q['answer'],list) else [q['answer']])]
            official = str(q['officialAnswerNumber'])
            require(official==''.join(correct)==d['original']['answer_official_label']==manifest['official_answer_verification']['answers'].get(qid),qid,'official_answer','data, reading, and independently extracted PDF answer labels must agree')
            choices = [{'label_official':labels[k],'text':v} for k,v in q['choices'].items()]
            require(d['original']['prompt']==q['question'] and d['original']['choices']==choices,qid,'original','prompt/choices must equal pinned data')
            require(isinstance(d['original']['conditions'],list),qid,'required','conditions must be an array; [] allowed when no separate conditions')
            for c in choices:
                require(bool(c['label_official']) and bool(c['text']),qid,'required','choice label/text')
            ask=d['ask']
            require(bool(ask.get('text')) and ask.get('direction') in ['correct','incorrect','other'] and ask.get('selection') in ['one','all','count'],qid,'required','ask text/direction/selection')
            require(len(ask['text'])<=60,qid,'ask_length',f'{len(ask["text"])} characters, limit 60')
            require(('二つ選べ' in ask['text'] and ask.get('required_count')==2 and ask['selection']=='count') if len(correct)==2 else ('一つ選べ' in ask['text'] and ask['selection']=='one'),qid,'ask_count','spoken selection count mismatch')
            polarity=next((w for w in ['誤っている','含まれない','関与しない','正しい','できない','できる'] if w in q['question']),None)
            if polarity:
                require(polarity in ask['text'],qid,'ask_polarity',polarity)
            for law in re.findall(r'[一-龥]+法', q['question']):
                if law.endswith(('取締法','保健法','保険法','増進法','基本法','福祉法')):
                    require(law in ask['text'],qid,'ask_law_name',law)
            titles=[s for s in d['segments'] if s['role']=='title']
            title=titles[0]['say'] if len(titles)==1 else ''
            n=int(qid.rsplit('q',1)[1])
            m=re.fullmatch(r'問'+str(n)+r'。([^。]+)。',title)
            require(bool(m),qid,'title_format','required: 問N。話題名。')
            topic=m[1] if m else ''
            require(0<len(topic)<=20,qid,'title_length',f'topic length {len(topic)}, limit 20')
            require(not any(w in topic for w in TITLE_BANNED),qid,'title_forbidden','generic task/instruction/answer words')
            require(not re.search(r'(する|できる|である|とは|です|ます|ない|ある)$',topic),qid,'title_noun_phrase','topic must be a noun phrase')
            for c in choices:
                if c['label_official'] in correct and len(compact(c['text']))>=2:
                    require(compact(c['text']) not in topic,qid,'title_answer_leak','exact correct choice text in topic')
            refs=set();ids=set()
            for s in d['segments']:
                for field in ['id','role','source_ref','say','transform_codes']:
                    require(bool(s.get(field)),qid,'required',s.get('id','?')+':'+field)
                require('choice_label' in s,qid,'required','choice_label key; null allowed for non-choice segments')
                require(s['id'] not in ids,qid,'segment_ids','duplicate segment id');ids.add(s['id'])
                require(s['role'] in ROLES and set(s['transform_codes'])<=CODES,qid,'role_or_transform',s['id'])
                if s['role'] in ['prompt','condition','choice','figure_overview']:
                    refs.add(s['source_ref'])
                require(not RAW.search(s['say']),qid,'raw_symbols',s['id']+':'+str(RAW.findall(s['say'])))
                if s['role']!='figure_notice':
                    require(not re.search(r'この図|ここを見|こちらを|下の表|ご覧ください',s['say']),qid,'screen_dependency',s['id'])
                require(not re.search(r'3秒|三秒|考える時間',s['say']),qid,'kit_pause',s['id'])
            needed={'prompt'}|{f'choices[{c["label_official"]}]' for c in choices}|{f'conditions[{i}]' for i in range(len(d['original']['conditions']))}
            require(needed<=refs,qid,'source_ref_coverage',str(sorted(needed-refs)))
            spoken_prompt=''.join(s['say'] for s in d['segments'] if s['role']=='prompt')
            require(numbers(q['question'])==numbers(spoken_prompt),qid,'prompt_numbers',f'{numbers(q["question"])} != {numbers(spoken_prompt)}')
            for word in PROTECTED:
                # Added connective words are allowed; protected source occurrences must survive.
                require(compact(q['question']).count(word)<=spoken_prompt.count(word),qid,'prompt_protected_word',word)
            spoken_choices=[s for s in d['segments'] if s['role']=='choice']
            require([s['choice_label'] for s in spoken_choices]==[c['label_official'] for c in choices],qid,'choice_order','order/label mismatch')
            for c,s in zip(choices,spoken_choices):
                require(s['say'].startswith(c['label_official']+'番。'),qid,'choice_spoken_label',s['id'])
                body=s['say'].split('番。',1)[-1]
                require(numbers(c['text'])==numbers(body),qid,'choice_numbers',s['id'])
                for word in PROTECTED:
                    require(compact(c['text']).count(word)<=body.count(word),qid,'choice_protected_word',s['id']+':'+word)
            require(len({s['say'].split('番。',1)[-1] for s in spoken_choices})==len({c['text'] for c in choices}),qid,'choice_distinctness','different choices became identical')
            reveal=[s for s in d['segments'] if s['role']=='reveal']
            prefix='正解は'+'と'.join(x+'番' for x in correct)+'。'
            require(len(reveal)==1 and reveal[0]['say'].startswith(prefix) and reveal[0]['choice_label']==official,qid,'reveal_label','spoken reveal label differs from source')
            if len(reveal)==1:
                for s in spoken_choices:
                    if s['choice_label'] in correct:
                        require(s['say'].split('番。',1)[-1].rstrip('。') in reveal[0]['say'],qid,'reveal_content','correct choice content missing')
            asks=[s for s in d['segments'] if s['role']=='ask']
            require(len(asks)==1 and asks[0]['say']==ask['text'],qid,'ask_segment','ask text differs from spoken text')
            require({e['choice_label'] for e in d['explanations']}==set(labels.values()),qid,'explanations','missing choice explanation entry')
            for e in d['explanations']:
                for field in ['choice_label','verdict','judgement_span','reason_mode','covered_by']:
                    require(bool(e.get(field)),qid,'required','explanations:'+field)
                require('error_span' in e,qid,'required','error_span key; null allowed for factually correct content')
                require(e['verdict']==('correct' if e['choice_label'] in correct else 'incorrect'),qid,'verdict','verdict must agree with official selection')
                require(e['judgement_span'] in choices[int(e['choice_label'])-1]['text'],qid,'judgement_span','span must occur in original')
                require(e['reason_mode'] in ['detailed','brief','omitted_trivial'] and e['covered_by'] in ids,qid,'reason_coverage','invalid mode/referenced segment')
            roles=[s['role'] for s in d['segments']]
            for role in ['title','prompt','choice','ask','reveal','reason','summary']:
                require(role in roles,qid,'roles','missing '+role)
            require(max(i for i,r in enumerate(roles) if r=='choice')<roles.index('ask')<roles.index('reveal')<roles.index('reason')<roles.index('summary'),qid,'flow','choice -> ask -> reveal -> reason -> summary')
            require(all(r not in ['reason','summary'] for r in roles[:roles.index('reveal')]),qid,'flow','explanation before reveal')
            if q.get('hasImage'):
                require(roles[1]=='figure_notice' and d['segments'][1]['say']=='次は図の問題です。画面を見られる方は図をご覧ください。',qid,'figure_notice','missing exact notice immediately after title')
                require('figure_overview' in roles and bool(d.get('figures')),qid,'figure_overview','missing figure overview/metadata')
            for f in d.get('figures',[]):
                require((f.get('id') in refs or f.get('source_ref') in refs) and f.get('kind') in ['diagram','table','formula'] and 'gist_note' in f,qid,'figure_required','invalid/missing figure fields')
                require(f.get('audio_mode')==('overview' if f['kind']=='diagram' else 'full'),qid,'figure_audio','tables and formulae must be full')
            results.append({'question_id':qid,'status':'pass' if len(failures)==start else 'fail','source_ref_coverage':needed<=refs,'official_answer_label':official,'title':title,'topic_characters':len(topic),'ask_characters':len(ask['text']),'segments':len(d['segments'])})
        except (OSError,KeyError,ValueError,TypeError,IndexError) as exc:
            require(False,qid,'invalid_file',str(exc));results.append({'question_id':qid,'status':'fail'})
    for n in [5,31,42,63,96]:
        warnings.append({'question_id':f'rinsho-kensagishi-2026-annual-pm-q{n}','code':'source_caveat','message':'原データの留意点を保持。公式正答は変更せず、一般論として過度に断定しない。'})
    warnings.append({'question_id':'unit','code':'scope','message':'図の細部はoverview。台本の静的検査のみ。音声合成、VOICEVOX query、ASR、映像・音量検査、F-1〜F-3の別モデル査読は未実施。'})
    report={'unitId':manifest['unitId'],'checked_at':datetime.now(timezone.utc).isoformat(),'source_revision':revision,'brief_revision':manifest['brief_revision'],'status':'pass' if not failures else 'fail','question_count':len(unit['questionIds']),'passed':sum(r['status']=='pass' for r in results),'failure_count':len(failures),'warning_count':len(warnings),'checks':['json_required_fields','pinned_prompt_and_choice_equality','manifest_order_and_file_set','source_ref_prompt_all_choices_conditions_figures','raw_unconverted_symbols','protected_words_and_numeric_content','official_pdf_reference_data_answer_reveal_and_verdict','choice_order_and_distinctness','figure_notice_overview_and_table_full','role_order','title_format_noun_phrase_20_chars_forbidden_words_exact_answer','ask_60_chars_polarity_law_names_selection_count'],'failures':failures,'warnings':warnings,'results':results}
    (BASE/'check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({k:report[k] for k in ['status','question_count','passed','failure_count','warning_count']},ensure_ascii=False))
    for f in failures: print(json.dumps(f,ensure_ascii=False))
    raise SystemExit(bool(failures))

if __name__=='__main__':
    main()
