#!/usr/bin/env python3
"""Static script audit. Run with python3 video-scripts/<unitId>/check.py.

Uses pinned git sources, not working-tree question data. Writes only check.json.
Empty conditions, correct-statement error_span and non-choice choice_label are
intentional. This does not claim synthesis, ASR, timing or independent peer review.
"""
from collections import Counter
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import unicodedata

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
DATA = 'data/questions/amateur1/2026-november.json'
REV37_BASELINE = 'b8dec90a0f5a4827b7d5310843a4f2707a8fa932'
EDITABLE_ROLES = {'reveal', 'reason', 'summary'}
VISUAL_ROLES = {'reason', 'summary', 'recap'}
VISUAL_KINDS = {'steps', 'table', 'compare', 'calc', 'figure_marks', 'term_list', 'timeline'}
INHERITED_ASK_WARNINGS = {
    'kogaku-q12': 'askでは「最大周波数偏移」の「最大」が脱落。本文とrev37解説に条件あり。',
    'kogaku-q16': 'askでは「単一正弦波」の条件が脱落。本文とrev37解説に条件あり。',
    'houki-q20': 'askでは「以内」「することができる」が脱落。本文とrev37解説に条件あり。',
}
BRIEF = 'ops/video/cloud-units.json'
RAW = re.compile(r'[A-Za-zＡ-Ｚａ-ｚ⇒⇔→←↑↓≦≧≤≥①-⑳ΩΩΑ-ω₀-₉ᵃ-ᶻᴬ-ᶻ√＝＋×÷<>_\[\]／/]|(?<=\d)[,，](?=\d{3})|[・－]{2,}')
ROLES = set('title figure_notice prompt condition figure_overview choice ask reveal reason summary recap opening_note cta'.split())
CODES = set('format label number_unit formula figure oral_reference oral_syntax'.split())
BANNED = re.compile('正解|答え|正しい|誤って|適切|適当|当てはま|該当するもの|選ぶ|選べ|区別|比較|読む|考える|すること|できる|できない|最大値|最小値')
PROTECTED = ['正しい','誤っている','適合しない','適合する','該当しない','該当する','最も近い','最も適切','できる','できない','しなければならない','してはならない','しなくてもよい','以上','以下','未満','超える','を超え','以前','以後','経過後','のみ','限り','必ず','原則','例外','除く','除き','ただし','全て','すべて','少なくとも','いずれか','それぞれ','一つ','遅滞なく','以内','直ちに']
LAWS = ['国際電気通信連合憲章','電気通信事業法','電波法施行規則','無線局運用規則','無線設備規則','無線通信規則','放送法','電波法']
ASK_GUARDS = {
 1:['等しく','1と6'], 2:['0.5','直列'],6:['正の半周期'],9:['正の電圧を1','正論理'],10:['無視できる','大きさ'],
 11:['同じ変調速度','シンボルレート','の場合'],12:['12.5','3.25','最高周波数'],13:['第1','下側波帯','第2','上側波帯'],16:['二次電圧の実効値は各100ボルト','無負荷','各ダイオードの特性は同一'],17:['上昇したとき'],19:['均一','二線式'],20:['同一','同軸線路上','第2高調波'],21:['標準大気','25メートル','16メートル'],23:['0ボルトのとき'],25:['等しい'],29:['順方向抵抗は零','逆方向抵抗は無限大'],
 32:['予備免許','延長','経過後2週間以内','届をしなかった','適合する'],33:['軽微','例外','工事後','届出'],
 35:['9キロヘルツを超え526.5キロヘルツ以下'],36:['別に定めのある場合','その定めによる'],38:['高周波','交流300ボルト','直流750ボルトを超える'],39:['遭難通信','例外'],40:['電気通信事業法','除く'],42:['自局への呼出し','呼出局の呼出符号が不確実','該当する'],43:['他に通報なく','送信終了','通信終了符号','海上移動業務以外','省略することができる'],47:['適合していないと認める場合','行うことができる','適合する'],48:['発生し','発生するおそれがある'],49:['登録局を除く','違反時','行うことができる','該当しない'],54:['アマチュア衛星業務の地上コマンド局と宇宙局間の制御信号を除く'],58:['廃止の届出','免許失効後'],59:['措置命令後','総務大臣が特に必要があると認めるとき']}
# These source layouts mark blanks with brackets, full-width Latin letters,
# or isolated kana. A letter inside アマチュア or the meter name Ａは is not a
# blank. Keep repeated labels in order (e.g. 法規問3 and 問18).
BLANK_LABELS = re.compile(r'\[([A-Dア-オ])\]|(?<![A-Za-zＡ-Ｚ])([Ａ-Ｄ])(?=[\s(（」①-⑳])|(?<![ァ-ヺ])([ア-オ])(?=\s)')
BLANK_NAMES = {'A':'エー','B':'ビー','C':'シー','D':'ディー',**{c:c for c in 'アイウエオ'}}
SPOKEN_BLANK_LABELS = re.compile(r'空欄(エー|ビー|シー|ディー|ア|イ|ウ|エ|オ)')
# Original units are converted according to their source context; all m in unit
# brackets are metres, whereas subscript m on I/V is a variable suffix.
UNITS = {'kΩ':'キロオーム','Ω':'オーム','mH':'ミリヘンリー','mS':'ミリジーメンス','mA':'ミリアンペア','μs':'マイクロ秒','kHz':'キロヘルツ','MHz':'メガヘルツ','Hz':'ヘルツ','km':'キロメートル','dB':'デシベル','V':'ボルト','A':'アンペア','W':'ワット','m':'メートル'}

def read(path):
    return json.loads(path.read_text())

def git(rev, path):
    return json.loads(subprocess.check_output(['git','show',f'{rev}:{path}'],cwd=ROOT))

def digits(text):
    result = ''
    for c in text:
        try: result += str(unicodedata.digit(c))
        except (ValueError,TypeError): result += c
    return result

def values(text):
    text = re.sub(r'(?<=\d),(?=\d{3}(?:\D|$))','',digits(text))
    return Counter(re.findall(r'\d+(?:\.\d+)?',text))

def morse(text):
    return [''.join('短点' if c=='・' else '長点' for c in g) for g in re.findall('[・－]+',text)]

def spoken_morse(text):
    # Punctuation distinguishes cells and groups, while this marker preserves
    # each character boundary. Separate cells at a 。 also close a code group.
    out=[]
    for part in re.split('文字区切り|。',text):
        atoms=re.findall('短点|長点',part)
        if atoms: out.append(''.join(atoms))
    return out

def main():
    manifest=read(HERE/'manifest.json')
    questions={q['id']:q for q in git(manifest['source_revision'],DATA)}
    unit=next(u for u in git(manifest['brief_revision'],BRIEF)[manifest['channel']] if u['unitId']==manifest['unitId'])
    official = git(manifest['source_revision'], DATA.replace('.json', '-sources.json'))['officialAnswers']
    global_errors=[]
    for k in ['unitId','channel','questionIds','created_at','source_revision']:
        if not manifest.get(k):global_errors.append('empty manifest.'+k)
    if manifest['questionIds']!=unit['questionIds']:global_errors.append('question order differs from cloud unit')
    if {p.stem for p in (HERE/'reading').glob('*.json')}!=set(unit['questionIds']):global_errors.append('reading file set differs from unit')
    results=[]
    for n,qid in enumerate(unit['questionIds'],1):
        errors=[];checks={};details={}
        def check(name,ok,detail=None):
            checks[name]=bool(ok)
            if detail is not None:details[name]=detail
            if not ok:errors.append(name)
        try:d=read(HERE/'reading'/f'{qid}.json')
        except (OSError,ValueError) as exc:
            results.append({'question_id':qid,'status':'fail','errors':[str(exc)]});continue
        q=questions[qid];segs=d.get('segments',[]);orig=d.get('original',{})
        binary=q['type']=='native-b' and q['nativeB']['mode']=='binary'
        native=q['type']=='native-b'
        required=['question_id','source_revision','source','original','ask','segments','explanations']
        fields=all(d.get(k) for k in required)
        fields=fields and all(d['source'].get(k) for k in ['paper_url','answer_url'])
        fields=fields and all(orig.get(k) for k in ['prompt','choices','answer_official_label']) and isinstance(orig.get('conditions'),list)
        fields=fields and all(all(k in s for k in ['id','role','source_ref','say','transform_codes','choice_label']) and s['say'].strip() and s['id'] and s['source_ref'] and s['role'] in ROLES and set(s['transform_codes'])<=CODES for s in segs)
        fields=fields and all(all(k in e for k in ['choice_label','verdict','judgement_span','error_span','reason_mode','covered_by']) and all(e[k] for k in ['choice_label','verdict','judgement_span','reason_mode','covered_by']) and e['reason_mode'] in ['detailed','brief','omitted_trivial'] for e in d['explanations'])
        check('required_fields',fields)
        check('question_and_revision',d['question_id']==qid and d['source_revision']==manifest['source_revision'])
        expected_choices=([{'label_official':str(i),'text':v} for i,v in enumerate(q['choices'].values(),1)] if not native else [{'label_official':c['id'],'text':c['label']} for c in q['nativeB']['candidates']])
        expected_conditions=[s['label']+'：'+s['prompt'] for s in q['nativeB']['slots']] if binary else []
        check('original_matches_pinned_data',orig['prompt']==q['question'] and orig['choices']==expected_choices and orig['conditions']==expected_conditions)
        check('source_urls',d['source']['paper_url']==q['sourcePdfUrl'] and d['source']['answer_url']==q['sourceAnswerUrl'])
        sources={'prompt':orig['prompt'],**{f'conditions[{i}]':c for i,c in enumerate(orig['conditions'])},**{f'choices[{c["label_official"]}]':c['text'] for c in orig['choices']}}
        full={ref:''.join(s['say'] for s in segs if s['source_ref']==ref and s['role'] in ['prompt','condition','choice']) for ref in sources}
        check('source_ref_coverage',all(full.values()),{'covered':list(ref for ref,t in full.items() if t),'expected':list(sources)})
        src=orig['prompt'];speech=full['prompt']
        blank_labels=[BLANK_NAMES[unicodedata.normalize('NFKC',next(g for g in m.groups() if g))] for m in BLANK_LABELS.finditer(src)]
        spoken_labels=SPOKEN_BLANK_LABELS.findall(speech)
        # 法規問21 has an unlabelled gap before を rather than a printed □.
        # Count instructional □ mentions too, so a missing gap cannot be
        # hidden by the opening instruction "空欄に入れるべき…".
        blank_count=src.count('□')+len(blank_labels)+len(re.findall(r'(?<=、) {2,}(?=を)',src))
        check('prompt_blank_labels_and_count',blank_labels==spoken_labels and blank_count==speech.count('空欄'),{'source_labels':blank_labels,'spoken_labels':spoken_labels,'source_count':blank_count,'spoken_count':speech.count('空欄')})
        word_changes=[{'ref':ref,'word':'アマチュア','source_count':src.count('アマチュア'),'spoken_count':full[ref].count('アマチュア')} for ref,src in sources.items() if src.count('アマチュア')!=full[ref].count('アマチュア')]
        check('amateur_word_preserved_in_full_readings',not word_changes,word_changes)
        raw=[{'segment':s['id'],'tokens':RAW.findall(s['say'])} for s in segs if RAW.search(s['say'])]
        check('no_raw_symbols_or_grouped_numbers',not raw,raw)
        num_errors=[];word_errors=[];morse_errors=[];unit_errors=[]
        for ref,src in sources.items():
            speech=full[ref]
            if ref.startswith('choices['):speech=re.sub(r'^\d+番。','',speech)
            if values(src)!=values(speech):num_errors.append({'ref':ref,'source':dict(values(src)),'spoken':dict(values(speech))})
            for word in PROTECTED:
                if src.count(word)>speech.count(word):word_errors.append({'ref':ref,'word':word})
            if '・' in src and morse(src)!=spoken_morse(speech):morse_errors.append({'ref':ref,'source':morse(src),'spoken':spoken_morse(speech)})
            for token in re.findall('〔([^〕]+)〕',src):
                if token=='Ω･m':expected='オームメートル'
                elif token=='Ω/m':expected='オーム毎メートル'
                else:expected=UNITS.get(token)
                if expected and expected not in speech:unit_errors.append({'ref':ref,'unit':token,'expected':expected})
        check('numeric_values_preserved_in_full_readings',not num_errors,num_errors)
        check('protected_words_preserved_in_full_readings',not word_errors,word_errors)
        check('morse_marks_and_character_boundaries',not morse_errors,morse_errors)
        check('units_read_in_context',not unit_errors,unit_errors)
        check('no_metres_read_as_letter',not any(re.search(r'\d(?:\.\d+)?\s*エム',s['say']) for s in segs))
        titles=[s for s in segs if s['role']=='title'];match=re.fullmatch(r'問'+str(q['qNumber'])+r'。([^。]+)。',titles[0]['say']) if len(titles)==1 else None
        topic=match[1] if match else ''
        check('title_format_length_and_banned_words',bool(match) and 0<len(topic)<=20 and not BANNED.search(topic),{'title':titles[0]['say'] if titles else None,'topic_length':len(topic)})
        a=d['ask'];asks=[s for s in segs if s['role']=='ask']
        check('ask_max_60_and_segment_match',bool(a.get('text')) and len(a['text'])<=60 and len(asks)==1 and asks[0]['say']==a['text'],{'text_length':len(a['text']),'segment_lengths':[len(s['say']) for s in asks]})
        guard_missing=[t for t in ASK_GUARDS.get(n,[]) if t not in a['text']]
        for law in LAWS:
            if law in orig['prompt'] and law not in a['text']:guard_missing.append(law)
        for word in ['誤っている','適合しない','該当しない','正しい','最も近い','最も適切']:
            if word in orig['prompt'] and word not in a['text']:guard_missing.append(word)
        check('ask_direction_laws_and_critical_conditions',not guard_missing,guard_missing)
        selection_ok=('一つ' in a['text'] if not native else ('全て' in a['text'] if binary else 'それぞれ一つ' in a['text']))
        check('ask_selection',selection_ok and a['selection']==('all' if native else 'one'))
        choice_segs=[s for s in segs if s['role']=='choice']
        check('official_choice_labels_and_order',[s['choice_label'] for s in choice_segs]==[c['label_official'] for c in expected_choices] and all(s['say'].startswith(s['choice_label']+'番。') for s in choice_segs))
        reveals=[s for s in segs if s['role']=='reveal']
        correct=orig['answer_official_label']==q['officialAnswerNumber'] and len(reveals)==1 and reveals[0]['choice_label']==q['officialAnswerNumber']
        if native:
            slots=[{'slot':s['label'],'answer_official_label':s['answer']} for s in q['nativeB']['slots']]
            correct=correct and d['slot_answers']==slots
            for s in slots:correct=correct and ('記述' if binary else '空欄')+s['slot']+'は'+s['answer_official_label']+'番' in reveals[0]['say']
            if binary:correct=correct and [e['verdict'] for e in d['slot_judgements']]==['correct' if s['answer']=='1' else 'incorrect' for s in q['nativeB']['slots']]
        else:correct=correct and reveals[0]['say'].startswith('正解は'+q['officialAnswerNumber']+'番。')
        number = q['qNumber']
        official_section = official[q['session']]
        published = [str(a) for a in official_section['A']] + [
            '・'.join(str(a) for a in slots) for slots in official_section['B']
        ]
        check('official_answer_and_reveal', correct and orig['answer_official_label'] == published[number-1])
        baseline = git(REV37_BASELINE, str((HERE/'reading'/f'{qid}.json').relative_to(ROOT)))
        protected = lambda segment: {
            key: value for key, value in segment.items()
            if key != 'say' or segment['role'] not in EDITABLE_ROLES
        }
        check('rev37_protected_content',
              [protected(s) for s in segs] == [protected(s) for s in baseline['segments']]
              and all(d[key] == value for key, value in baseline.items()
                      if key not in {'segments', 'explanations', 'visuals', 'imageUrls'}))
        check('rev37_post_reveal_rewritten',
              all(new['say'] != old['say']
                  for new, old in zip(segs, baseline['segments'])
                  if old['role'] in EDITABLE_ROLES))
        visuals = d.get('visuals', [])
        anchors = [aid for visual in visuals for aid in visual['after_segment']]
        visual_segment_ids = {segment['id'] for segment in segs if segment['role'] in VISUAL_ROLES}
        figures = list(dict.fromkeys(url for fig in d.get('figures', []) for url in fig['source_images']))
        check('rev37_visuals_and_source_images', len(anchors) == len(set(anchors))
              and set(anchors) <= visual_segment_ids
              and all(visual.get('after_segment') and visual['kind'] in VISUAL_KINDS
                      and visual.get('title') and visual.get('caption') and 1 <= len(visual['rows']) <= 4
                      and (visual['kind'] != 'calc' or any(re.search(r'[0-9]', pin)
                           for pin in visual.get('pinned_numbers', [])))
                      for visual in visuals)
              and d.get('imageUrls', []) == figures)
        expected_verdicts=[]
        for c in expected_choices:
            if native:v='correct' if any(s['answer']==c['label_official'] for s in q['nativeB']['slots']) else 'incorrect'
            else:
                is_answer=c['label_official']==q['officialAnswerNumber']
                v=('incorrect' if is_answer else 'correct') if a['direction']=='incorrect' else ('correct' if is_answer else 'incorrect')
            expected_verdicts.append(v)
        check('explanation_verdicts',len(d['explanations'])==len(expected_choices) and [e['choice_label'] for e in d['explanations']]==[c['label_official'] for c in expected_choices] and [e['verdict'] for e in d['explanations']]==expected_verdicts)
        ids=[s['id'] for s in segs];reason_ids={s['id'] for s in segs if s['role']=='reason'}
        check('explanation_coverage',len(ids)==len(set(ids)) and all(set(e['covered_by'])<=reason_ids for e in d['explanations']+d.get('slot_judgements',[])))
        roles=[s['role'] for s in segs];ri=roles.index('reveal');ai=roles.index('ask')
        check('segment_order',roles.index('title')<roles.index('prompt')<min(i for i,r in enumerate(roles) if r=='choice')<ai<ri and all(r in ['reveal','reason','summary','cta'] for r in roles[ri:]) and roles[-1] in ['summary','cta'])
        check('no_explicit_thinking_pause',not any('3秒' in s['say'] or s['role']=='pause' for s in segs))
        check('figure_notice_and_overview',not q.get('hasImage') or (len([s for s in segs if s['role']=='figure_notice' and s['say']=='次は図の問題です。画面を見られる方は図をご覧ください。'])==1 and any(s['role']=='figure_overview' and s['say'] for s in segs) and roles[roles.index('title')+1]=='figure_notice'))
        screen_only=[s['id'] for s in segs if s['role']!='figure_notice' and re.search('ここを見て|こちらを見|この図のとおり|赤いところ|下の表を見|画面を見て',s['say'])]
        check('no_screen_only_phrases',not screen_only,screen_only)
        warnings=[msg for suffix, msg in INHERITED_ASK_WARNINGS.items() if qid.endswith(suffix)]
        if q['session']=='houki':warnings.append('法令基準日は公表問題・出典データに明記がないため未確定。試験問題記載の規定に準拠。')
        results.append({'question_id':qid,'status':'pass' if not errors else 'fail','checks':checks,'details':details,'errors':errors,'warnings':warnings,'sha256':hashlib.sha256((HERE/'reading'/f'{qid}.json').read_bytes()).hexdigest()})
    report={'unitId':manifest['unitId'],'checked_at':datetime.now(timezone.utc).isoformat(),'source_revision':manifest['source_revision'],'brief_revision':manifest['brief_revision'],'scope':'JSON台本の静的機械チェック。音声合成、実発音、無音、3秒の実時間、音量、動画フレーム、別モデル査読は未実施。意味・先出しを機械だけで完全には保証しない。','command':f'python3 video-scripts/{HERE.name}/check.py','status':'pass' if not global_errors and all(r['status']=='pass' for r in results) else 'fail','question_count':len(results),'passed':sum(r['status']=='pass' for r in results),'failed':sum(r['status']=='fail' for r in results),'global_errors':global_errors,'rev37_baseline':REV37_BASELINE,'official_answer_fields':sum(len(section['A']) + sum(map(len, section['B'])) for section in official.values()),'inherited_ask_warnings':INHERITED_ASK_WARNINGS,'warnings':['法令基準日の明示は出典から確認できず、年から推定していない。','別モデルによるF-1〜F-3査読、VOICEVOX queryとASR検査はこの静的チェックの対象外。'],'results':results}
    (HERE/'check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({k:report[k] for k in ['status','question_count','passed','failed','global_errors']},ensure_ascii=False))
    for r in results:
        if r['status']=='fail':print(r['question_id'],json.dumps({k:r.get('details',{}).get(k) for k in r['errors']},ensure_ascii=False))
    return 0 if report['status']=='pass' else 1

if __name__=='__main__':
    sys.exit(main())
