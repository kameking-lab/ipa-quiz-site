#!/usr/bin/env python3
"""Run with python3 video-scripts/shihoshoshi-2026a-all-full/check.py.
Read pinned Git inputs without modifying them; write only this unit's check.json.
This is a text check. It does not assert synthesized audio/video quality.
"""
import collections
import datetime
import json
from pathlib import Path
import re
import subprocess
import sys
import unicodedata

UNIT = Path(__file__).resolve().parent
REPO = UNIT.parent.parent
ROLES = set('title figure_notice prompt condition figure_overview choice ask reveal reason summary recap opening_note cta'.split())
TRANSFORMS = set('format label number_unit formula figure oral_reference oral_syntax'.split())
RAW_SYMBOLS = re.compile(r'[⇒→←↔≦≧≤≥①-⑳Ωω±×÷=<>_{}\[\]Ａ-ＺA-Za-z０-９]|[()（）【】]|\d')
PROTECTED = re.compile('|'.join(sorted(['誤っている','正しい','できない','できる','以上','超える','未満','以下','以前','以後','しなければならない','してはならない','しなくてもよい','のみ','限り','必ず','原則','例外','除く','ただし','全て','いずれか','少なくとも'], key=len, reverse=True)))

def git(*args):
    return subprocess.check_output(['git', *args], cwd=REPO, text=True)

def read(path):
    return json.loads(path.read_text())

def compact(s):
    return re.sub(r'\s+', '', unicodedata.normalize('NFKC', s))

def kanji(n):
    n = int(n)
    if n == 0:
        return '零'
    if n >= 10000:
        return kanji(n // 10000) + '万' + (kanji(n % 10000) if n % 10000 else '')
    result = ''
    for value, unit in [(1000, '千'), (100, '百'), (10, '十')]:
        digit, n = divmod(n, value)
        if digit:
            result += ('' if digit == 1 else '一二三四五六七八九'[digit-1]) + unit
    return result + ('一二三四五六七八九'[n-1] if n else '')

def semantic_text(s):
    """Allow only documented label/format/number readings, retaining all other words."""
    s = compact(s)
    s = re.sub(r'(?<=\d),(?=\d)', '', s)
    s = re.sub(r'\d+\.\d+', lambda m: kanji(m[0].split('.')[0]) + '点' + ''.join(kanji(c) for c in m[0].split('.')[1]), s)
    s = re.sub(r'\d+', lambda m: kanji(m[0]), s)
    for a, b in zip('ABCDEFm', ['エー','ビー','シー','ディー','イー','エフ','メートル']):
        s = s.replace(a, b)
    s = s.replace('記述', '').replace('空欄', '')
    return ''.join(c for c in s if unicodedata.category(c)[0] not in 'PZ')


def main():
    manifest = read(UNIT / 'manifest.json')
    source_rev = manifest['source_revision']
    brief_rev = manifest['brief_revision']
    source = {q['id']: q for q in json.loads(git('show', source_rev + ':' + manifest['source_path']))}
    units = json.loads(git('show', brief_rev + ':ops/video/cloud-units.json'))
    official_unit = next(u for u in units['@kakomon-ai-money'] if u['unitId'] == UNIT.name)
    failures = []
    results = []
    assertions = collections.Counter()
    def check(ok, rule, qid, detail=''):
        assertions[rule] += 1
        if not ok:
            failures.append({'question_id': qid, 'rule': rule, 'detail': detail})
    check(manifest['unitId'] == UNIT.name and manifest['channel'] == '@kakomon-ai-money', 'manifest', 'manifest')
    check(manifest['questionIds'] == official_unit['questionIds'], 'question_order', 'manifest')
    for key in ['created_at', 'source_revision', 'brief_revision']:
        check(bool(manifest.get(key)), 'required', 'manifest', key)
    expected = {qid + '.json' for qid in manifest['questionIds']}
    check({p.name for p in (UNIT/'reading').glob('*.json')} == expected, 'question_inventory', 'manifest')
    for qid in manifest['questionIds']:
        before = len(failures)
        q = source[qid]
        try:
            d = read(UNIT/'reading'/(qid+'.json'))
        except (OSError, ValueError) as e:
            check(False, 'json', qid, str(e)); continue
        check(True, 'json', qid)
        for key in ['question_id','source_revision','source','original','ask','segments','explanations']:
            check(bool(d.get(key)), 'required', qid, key)
        check(d['question_id'] == qid and d['source_revision'] == source_rev, 'source_revision', qid)
        for key, field in [('paper_url','sourcePdfUrl'),('answer_url','sourceAnswerUrl'),('law_reference_date','lawReferenceDate')]:
            check(bool(d['source'].get(key)) and d['source'][key] == q[field], 'source_metadata', qid, key)
        check(d['original']['prompt'] == q['question'], 'original_prompt', qid)
        check(d['original']['conditions'] == [], 'original_conditions', qid)
        choices = d['original']['choices']
        check([(c['data_label'],c['text']) for c in choices] == list(q['choices'].items()), 'original_choices', qid)
        check([c['label_official'] for c in choices] == ['1','2','3','4','5'], 'official_labels', qid)
        answer = q['officialAnswerNumber']
        check(d['original']['answer_official_label'] == answer and d['original']['answer_data_label'] == q['answer'], 'answer', qid)
        check(choices[int(answer)-1]['data_label'] == q['answer'], 'answer_mapping', qid)
        ss = d['segments']; ids = [s['id'] for s in ss]
        check(len(ids) == len(set(ids)), 'segment_ids', qid)
        for s in ss:
            for key in ['id','role','source_ref','say','transform_codes']:
                check(bool(s.get(key)), 'required_segment', qid, s.get('id','?')+':'+key)
            check('choice_label' in s, 'required_segment', qid, s['id']+':choice_label')
            check(s['role'] in ROLES and set(s['transform_codes']) <= TRANSFORMS, 'segment_schema', qid, s['id'])
            check(not RAW_SYMBOLS.search(s['say']), 'raw_symbols', qid, s['id'])
        prompt_segments = [s for s in ss if s['source_ref']=='prompt' and s['role'] in ['prompt','condition']]
        check(compact(''.join(s.get('source_text','') for s in prompt_segments)) == compact(q['question']), 'prompt_coverage', qid)
        for s in prompt_segments:
            is_table = q.get('hasImage') and s['role']=='condition'
            if not is_table:
                check(semantic_text(s['say']) == semantic_text(s['source_text']), 'spoken_content', qid, s['id'])
            check(collections.Counter(PROTECTED.findall(compact(s['source_text']))) == collections.Counter(PROTECTED.findall(s['say'])), 'protected_words', qid, s['id'])
        cs = [s for s in ss if s['role']=='choice']
        check([s['choice_label'] for s in cs] == [c['label_official'] for c in choices], 'choice_order', qid)
        for c in choices:
            matching = [s for s in cs if s['source_ref']=='choices['+c['label_official']+']']
            check(len(matching)==1, 'choice_coverage', qid, c['label_official'])
            if not matching: continue
            s = matching[0]
            check(s.get('source_text') == c['text'], 'choice_coverage', qid, c['label_official'])
            expected_say = kanji(c['label_official'])+'番。'
            if re.fullmatch('[アイウエオ]{2}',c['text']):
                expected_say += '記述、'+c['text'][0]+'と、記述、'+c['text'][1]+'。'
            else:
                expected_say += re.sub(r'(?m)^([アイウエオ])\s+',r'空欄\1は、',c['text']).replace('\n','。')+'。'
            check(semantic_text(s['say'])==semantic_text(expected_say), 'choice_spoken_content', qid, c['label_official'])
        roles = [s['role'] for s in ss]
        check(roles.count('ask')==1 and roles.count('reveal')==1 and roles.index('ask')>max(i for i,r in enumerate(roles) if r=='choice') and roles.index('reveal')>roles.index('ask'), 'flow', qid)
        reveal = next(s for s in ss if s['role']=='reveal')
        check(reveal['choice_label']==answer and reveal['say'].startswith('正解は'+kanji(answer)+'番。'), 'reveal_answer', qid)
        target = choices[int(answer)-1]['text']
        if re.fullmatch('[アイウエオ]{2}',target):
            check(all('記述、'+k in reveal['say'] for k in target), 'reveal_content', qid)
        else:
            check('空欄アが総議員、空欄エが天皇' in reveal['say'], 'reveal_content', qid)
        header = compact(q['question']).split('どれか。')[0]
        direction = 'incorrect' if '誤っているものの組合せ' in header else ('correct' if '正しいものの組合せ' in header else 'other')
        check(d['ask']['direction']==direction and d['ask']['selection']=='one' and compact(d['ask']['text']) in compact(q['question']), 'ask', qid)
        check(semantic_text(next(s for s in ss if s['role']=='ask')['say'])==semantic_text(d['ask']['text']), 'ask_spoken_content', qid)
        check(len(d['explanations'])==5, 'explanations', qid)
        for e in d['explanations']:
            check(all(e.get(k) for k in ['choice_label','verdict','judgement_span','reason_mode','covered_by']), 'required_explanation', qid)
            check(e['verdict']==('correct' if e['choice_label']==answer else 'incorrect'), 'explanation_verdict', qid, e['choice_label'])
            check(e['reason_mode'] in ['detailed','brief','omitted_trivial'] and all(r in ids for r in e['covered_by']), 'reason_coverage', qid)
        if 'statement_judgements' in d:
            js = d['statement_judgements']
            check({j['statement_label'] for j in js}==set('アイウエオ'), 'statement_inventory', qid)
            desired = 'incorrect' if direction=='incorrect' else 'correct'
            check(''.join(sorted(j['statement_label'] for j in js if j['verdict']==desired)) == target, 'statement_verdict', qid)
            for j in js:
                check(j['judgement_span'] in q['question'] and j['covered_by'] in ids, 'judgement_span', qid, j['statement_label'])
        if q.get('hasImage'):
            check(d['figures'][0]['kind']=='table' and d['figures'][0]['audio_mode']=='full', 'table_full', qid)
            check(any(s['role']=='figure_notice' and s['say']=='次は図の問題です。画面を見られる方は図をご覧ください。' for s in ss) and 'figure_overview' in roles, 'figure_notice', qid)
            table = next(s for s in prompt_segments if s['role']=='condition')
            # Count every source numeric value, including repeated dates and all receipt numbers.
            nums = collections.Counter(re.findall(r'\d+', re.sub(r'(?<=\d),(?=\d)','',compact(table['source_text']))))
            for n, count in nums.items():
                check(table['say'].count(kanji(n))>=count, 'table_values', qid, n)
            for text in ['甲区','乙区','所有権移転','根抵当権設定','地上権設定','地上権抵当権設定','同日設定','金五千万円','金三千万円','五十年','株式会社ビー銀行','シー株式会社','株式会社ディー銀行']:
                check(text in table['say'], 'table_fields', qid, text)
        for s in ss:
            if s['role']!='figure_notice':
                check(not re.search(r'この図|ここを見て|こちらをご覧|赤いところ|下の表',s['say']), 'screen_dependence', qid, s['id'])
        results.append({'question_id':qid,'status':'pass' if len(failures)==before else 'fail','segments':len(ss),'answer_official_label':answer})
    report = dict(unitId=UNIT.name,checked_at=datetime.datetime.now(datetime.timezone.utc).isoformat(),source_revision=source_rev,brief_revision=brief_rev,scope='台本JSONの静的機械検査。音声・動画は未生成。',status='pass' if not failures else 'fail',question_count=len(results),passed=sum(r['status']=='pass' for r in results),failed=len(failures),assertions=dict(assertions),failures=failures,warnings=[{'code':'PRECEDENT_VERIFICATION','message':'e-Govの参照法令23件を取得し、明示条番号の存在と指摘箇所を確認。個々の判例・登記先例の原文との独立照合は全件完了していない。解説はorigin/mainの解説に基づく。'}],official_source_verification=manifest['official_source_verification'],review=dict(scope='R5 F-1〜F-3、全65問を別エージェントで一括点検',findings_fixed=['サービス名AIの読み','午前第3問の語句群の区切り','条番号削除後の文法','対話のjudgement_span','午前第33問の新設合併の根拠条番号']),results=results)
    (UNIT/'check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({k:report[k] for k in ['status','question_count','passed','failed']},ensure_ascii=False))
    for failure in failures[:20]:print(json.dumps(failure,ensure_ascii=False))
    return bool(failures)

if __name__=='__main__':
    sys.exit(main())
