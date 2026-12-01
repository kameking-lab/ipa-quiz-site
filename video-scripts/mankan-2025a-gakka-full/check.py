#!/usr/bin/env python3
"""Script-only audit. Run: python video-scripts/mankan-2025a-gakka-full/check.py [--source-git GIT_DIR].

Source refs alone do not prove coverage: source spans are concatenated and compared
with the git source, and their actual speech is checked against the recorded symbol
readings. Audio, visual rendering, legal interpretation and semantic hint detection
are outside this mechanical check. No application files are read or written.
"""
import argparse
import collections
import copy
import datetime
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import unicodedata

ROOT = Path(__file__).resolve().parent
ROLES = set('title figure_notice prompt condition figure_overview choice ask reveal reason summary recap opening_note cta'.split())
TRANSFORMS = set('format label number_unit formula figure oral_reference oral_syntax'.split())
RAW = re.compile(r'[⇒⇔→←≤≥≦≧≠①-⑳❶-❿Ωω☆★℃ℓ％%／/−〜～Ａ-Ｚａ-ｚA-Za-z]|[<>×÷=+^_{}\\]|(?<=\d),(?=\d)')
BANNED_TITLE = re.compile(r'区別|比較|読む|考え|選[ぶべん択]|当てはま|正解|誤り|誤って|正しい|適切|不適切|できる|できない|以上|以下|未満|超える|答え')
POLARITIES = ['誤っている', '正しい', '適切でない', '適切な', '有効に成立しない', '規定されていない']
ASK_MODALITIES = ['することができない', 'することができる', 'することはできない', 'することはできる', 'できない', 'できる', 'なければならない', 'なければならず', 'なくてはならない', 'してはならない', 'なくてもよい']
# Longest first: a positive substring inside a longer negative must not pass.
ASK_PROTECTED = re.compile('|'.join(re.escape(t) for t in sorted(POLARITIES + ASK_MODALITIES, key=len, reverse=True)))
LAW_NAMES = ['マンションの建替え等の円滑化に関する法律', 'マンション管理適正化法', '被災区分所有法', '不動産登記法', '区分所有法', '借地借家法', '民法', '都市計画法', '建築基準法', '水道法', '消防法']


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def compact(text):
    """Only typography and pauses are ignored, never words, digits or boundaries."""
    return re.sub(r'[\s。、，,（）()「」：:・]', '', unicodedata.normalize('NFKC', text))


def expected_speech(text, symbols):
    # Per-question readings are explicit, reviewable data; no generation code is imported.
    for item in sorted(symbols, key=lambda x: len(x['literal']), reverse=True):
        text = text.replace(item['literal'], item['reading'])
    return compact(text)


def direction(prompt):
    return 'incorrect' if any(t in prompt for t in ['誤っている','適切でない','有効に成立しない','規定されていない']) else 'correct'


def ask_protected_check(d, q):
    # The first line is the question stem; later lines can be individual
    # statements in combination/count questions, not the repeated ask.
    stem = q['question'].split('\n')[0]
    source_terms = ASK_PROTECTED.findall(stem)
    text_terms = ASK_PROTECTED.findall(d['ask']['text'])
    say_terms = ASK_PROTECTED.findall(next(s['say'] for s in d['segments'] if s['role'] == 'ask'))
    expected = collections.Counter(source_terms)
    return dict(source_question=stem, source_terms=source_terms,
                text_terms=text_terms, say_terms=say_terms,
                text_matches_source=collections.Counter(text_terms) == expected,
                say_matches_source=collections.Counter(say_terms) == expected)


def audit(d, q, manifest):
    errors = []
    def need(ok, code):
        if not ok:
            errors.append(code)
    try:
        for key in ['question_id','source_revision','source','original','ask','segments','explanations']:
            need(bool(d.get(key)), 'required.' + key)
        need(d['question_id'] == q['id'], 'question_id')
        need(d['source_revision'] == manifest['source_revision'], 'source_revision')
        for key, source_key in [('paper_url','sourcePdfUrl'),('answer_url','sourceAnswerUrl'),('law_reference_date','lawReferenceDate')]:
            need(bool(d['source'].get(key)) and d['source'][key] == q[source_key], 'source.' + key)
        o = d['original']; segs = d['segments']; sy = d.get('symbols', [])
        need(o['prompt'] == q['question'], 'original.prompt')
        need(isinstance(o['conditions'], list), 'original.conditions')
        choices = o['choices']; labels = [str(i) for i in range(1, len(q['choices']) + 1)]
        need([c['label_official'] for c in choices] == labels, 'original.labels')
        need([c['text'] for c in choices] == list(q['choices'].values()), 'original.choices')
        need([c['source_data_label'] for c in choices] == list(q['choices']), 'original.data_labels')
        need(o['answer_official_label'] == str(q['officialAnswerNumber']), 'answer.official_number')
        need(o['answer_data_label'] == q['answer'], 'answer.data_label')
        need(manifest['label_mapping'][q['answer']] == o['answer_official_label'], 'answer.mapping')
        ids = [s['id'] for s in segs]
        need(len(ids) == len(set(ids)), 'segments.unique_ids')
        for s in segs:
            for k in ['id','role','source_ref','say']:
                need(isinstance(s.get(k), str) and bool(s[k].strip()), f'segment.{s.get("id")}.{k}')
            need(s['role'] in ROLES, 'segment.role')
            need(isinstance(s['transform_codes'], list) and set(s['transform_codes']) <= TRANSFORMS, 'segment.transforms')
            need('choice_label' in s, 'segment.choice_label')
            need(not RAW.search(s['say']), f'raw_symbol.{s["id"]}')
            need(not re.search(r'(?:この図|こちら|ここを見て|下の表|赤いところ)', s['say']), 'screen_dependency')
            need(not re.search(r'3秒|三秒|考える時間|シンキングタイム', s['say']), 'think_time_in_script')
            if s['role'] == 'choice':
                need(s['source_ref'] == f'choices[{s["choice_label"]}]', 'choice.source_ref')
                prefix = s['choice_label'] + '番。'
                need(s['say'].startswith(prefix), 'choice.spoken_label')
                actual = s['say'][len(prefix):]
                need(expected_speech(s['source_text'], sy) == compact(actual), f'speech.choice[{s["choice_label"]}]')
            if s['role'] in ['prompt','condition']:
                need(s['source_ref'] == 'prompt' if s['role'] == 'prompt' else bool(re.fullmatch(r'conditions\[\d+\]', s['source_ref'])), 'segment.content_source_ref')
                need(expected_speech(s['source_text'], sy) == compact(s['say']), f'speech.{s["id"]}')
        required_refs = ['prompt'] + [f'conditions[{i}]' for i in range(len(o['conditions']))] + [f'choices[{l}]' for l in labels]
        covered = {s['source_ref'] for s in segs if s['role'] in ['prompt','condition','choice'] and s['say'].strip()}
        need(set(required_refs) <= covered, 'source_ref.coverage')
        need(compact(''.join(s['source_text'] for s in segs if s['role'] == 'prompt')) == compact(q['question']), 'source_text.full_prompt')
        for c in choices:
            matches = [s for s in segs if s['role'] == 'choice' and s['choice_label'] == c['label_official']]
            need(len(matches) == 1 and matches[0]['source_text'] == c['text'], 'source_text.full_choice.' + c['label_official'])
        for i, condition in enumerate(o['conditions']):
            need(compact(''.join(s['source_text'] for s in segs if s['source_ref'] == f'conditions[{i}]' and s['role'] == 'condition')) == compact(condition), 'source_text.condition')
        ts = [s for s in segs if s['role'] == 'title']
        need(len(ts) == 1, 'title.count')
        title = ts[0]['say']
        tm = re.fullmatch(r'問' + str(q['qNumber']) + r'。([^。]+)。', title)
        need(bool(tm), 'title.format')
        topic = tm[1] if tm else ''
        need(0 < len(topic) <= 20, 'title.topic_max20')
        need(not BANNED_TITLE.search(topic), 'title.forbidden')
        # Approved neutral noun phrases supplement the lexical prohibition list.
        need(topic == manifest['approved_neutral_topics'][q['id']], 'title.neutral_topic')
        ask = d['ask']; asksegs = [s for s in segs if s['role'] == 'ask']
        need(0 < len(ask['text']) <= 60, 'ask.max60')
        need(len(asksegs) == 1 and 0 < len(asksegs[0]['say']) <= 60, 'ask.say_max60')
        need(compact(ask['text']) == compact(asksegs[0]['say']), 'ask.say_matches_text')
        stem = q['question'].split('\n')[0]
        need(ask['direction'] == direction(stem), 'ask.direction')
        need(ask['selection'] == ('count' if 'いくつあるか' in stem else 'one'), 'ask.selection')
        for term in POLARITIES:
            if term in stem:
                need(term in ask['text'] and term in asksegs[0]['say'], 'ask.protected.' + term)
        protected = ask_protected_check(d, q)
        need(protected['text_matches_source'], 'ask.protected_terms.text')
        need(protected['say_matches_source'], 'ask.protected_terms.say')
        # Names in explanatory parentheses are not additional laws named by the question.
        for law in LAW_NAMES:
            if law in stem:
                need(law in ask['text'] and law in asksegs[0]['say'], 'ask.law.' + law)
        if 'いくつあるか' not in stem:
            need('一つ' in ask['text'], 'ask.selection_word')
        reveals = [s for s in segs if s['role'] == 'reveal']
        need(len(reveals) == 1 and reveals[0]['choice_label'] == str(q['officialAnswerNumber']), 'reveal.label')
        need(reveals[0]['say'].startswith(f'正解は{q["officialAnswerNumber"]}番。'), 'reveal.spoken_label')
        ex = d['explanations']
        need([x['choice_label'] for x in ex] == labels, 'explanations.coverage')
        combination = '組合せ' in stem or 'いくつあるか' in stem
        for x,c in zip(ex,choices):
            selected = x['choice_label'] == o['answer_official_label']
            want = ('incorrect' if selected else 'correct') if ask['direction'] == 'incorrect' and not combination else ('correct' if selected else 'incorrect')
            need(x['verdict'] == want, 'explanations.verdict.' + x['choice_label'])
            need(bool(x['judgement_span']) and x['judgement_span'] in c['text'], 'explanations.judgement_span')
            need('error_span' in x, 'explanations.error_span_field')
            need(x['reason_mode'] in ['detailed','brief','omitted_trivial'], 'explanations.reason_mode')
            need(x['covered_by'] in ids and next(s for s in segs if s['id'] == x['covered_by'])['role'] == 'reason', 'explanations.covered_by')
        roles = [s['role'] for s in segs]
        need([s['choice_label'] for s in segs if s['role'] == 'choice'] == labels, 'order.choices')
        ai = roles.index('ask'); ri = roles.index('reveal')
        need(max(i for i,r in enumerate(roles) if r == 'choice') < ai < ri < roles.index('reason') < roles.index('summary'), 'order.flow')
        need(not any(r in ['reveal','reason','summary'] for r in roles[:ai]), 'order.pre_answer')
        if q.get('hasImage') or d.get('figures'):
            notices = [s for s in segs if s['role'] == 'figure_notice']
            need(len(notices) == 1 and notices[0]['say'] == '次は図の問題です。画面を見られる方は図をご覧ください。', 'figure.notice')
            need(any(s['role'] == 'figure_overview' and s['say'].strip() for s in segs), 'figure.overview')
            need(roles.index('figure_notice') == roles.index('title') + 1, 'figure.order')
        for e in d.get('evidence', []):
            need(bool(e.get('claim')) and e.get('source','').startswith('https://'), 'evidence.required')
    except (KeyError, TypeError, IndexError, ValueError, StopIteration) as e:
        errors.append('schema.' + str(e))
    return errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source-git', help='git directory containing source_revision; defaults to workspace git')
    args = parser.parse_args()
    manifest = json.loads((ROOT/'manifest.json').read_text())
    cmd = ['git'] + (['--git-dir=' + args.source_git] if args.source_git else [])
    blob = subprocess.check_output(cmd + ['show',manifest['source_revision'] + ':' + manifest['source_question_path']], cwd=ROOT)
    questions = {q['id']:q for q in json.loads(blob)}
    m_errors=[]
    for k in ['unitId','channel','questionIds','created_at','source_revision']:
        if not manifest.get(k):m_errors.append('required.' + k)
    if manifest['unitId'] != 'mankan-2025a-gakka-full' or manifest['channel'] != '@kakomon-ai-money':m_errors.append('manifest.target')
    if manifest['questionIds'] != [q['id'] for q in questions.values()]:m_errors.append('manifest.question_order')
    expected=set(manifest['questionIds']); found={p.stem for p in (ROOT/'reading').glob('*.json')}
    if expected != found:m_errors.append('manifest.file_set')
    results=[]; docs={}
    for qid in manifest['questionIds']:
        path=ROOT/'reading'/f'{qid}.json'
        try:
            d=json.loads(path.read_text()); docs[qid]=d
            errors=audit(d,questions[qid],manifest)
            t=next(s['say'] for s in d['segments'] if s['role']=='title')
            topic=t.split('。')[1]
            ask_say=next(s['say'] for s in d['segments'] if s['role']=='ask')
            results.append(dict(question_id=qid,status='pass' if not errors else 'fail',errors=errors,sha256=sha(path),source_ref_coverage={'prompt':True,'choices':[c['label_official'] for c in d['original']['choices']]},title={'say':t,'format_ok':'title.format' not in errors,'topic_length':len(topic),'max20_ok':0<len(topic)<=20,'forbidden_ok':not bool(BANNED_TITLE.search(topic)),'approved_neutral_noun_phrase':topic==manifest['approved_neutral_topics'][qid]},ask={'text_length':len(d['ask']['text']),'say_length':len(ask_say),'max60_ok':0<len(d['ask']['text'])<=60 and 0<len(ask_say)<=60,'protected_terms':ask_protected_check(d,questions[qid])},answer={'data_label':d['original']['answer_data_label'],'official_label':d['original']['answer_official_label'],'matches_source':d['original']['answer_data_label']==questions[qid]['answer'] and d['original']['answer_official_label']==str(questions[qid]['officialAnswerNumber'])}))
        except (OSError,ValueError,KeyError,StopIteration) as e:
            results.append(dict(question_id=qid,status='fail',errors=[str(e)]))
    # Negative controls check that the audit actually detects independent corruptions.
    qid=manifest['questionIds'][0]; base=docs[qid];q=questions[qid]
    mutations={
      'missing_required':lambda d:d.pop('source_revision'),
      'missing_source_ref':lambda d:d['segments'].__setitem__(next(i for i,s in enumerate(d['segments']) if s['role']=='prompt'),dict(next(s for s in d['segments'] if s['role']=='prompt'),source_ref='unknown')),
      'missing_spoken_words':lambda d:next(s for s in d['segments'] if s['role']=='choice').update(say='1番。省略。'),
      'raw_symbol':lambda d:next(s for s in d['segments'] if s['role']=='choice').update(say='1番。①⇒Ω。'),
      'wrong_answer':lambda d:d['original'].update(answer_official_label='4'),
      'invalid_title_format':lambda d:next(s for s in d['segments'] if s['role']=='title').update(say='問1 規約共用部分'),
      'long_title':lambda d:next(s for s in d['segments'] if s['role']=='title').update(say='問1。'+'題'*21+'。'),
      'forbidden_title':lambda d:next(s for s in d['segments'] if s['role']=='title').update(say='問1。規約を比較する。'),
      'long_ask_text':lambda d:d['ask'].update(text='あ'*61),
      'long_ask_say':lambda d:next(s for s in d['segments'] if s['role']=='ask').update(say='あ'*61),
      'reversed_polarity':lambda d:d['ask'].update(text=d['ask']['text'].replace('誤っている','正しい')),
    }
    controls={}
    for name,mutate in mutations.items():
        d=copy.deepcopy(base);mutate(d);controls[name]=bool(audit(d,q,manifest))
    # Regression: even identical ask text/speech must fail if both lose the
    # statutory obligation. Check the specific errors, not unrelated failures.
    obligation_id = 'mankan-2025-annual-gakka-q9'
    for target in ['text', 'say', 'both']:
        d = copy.deepcopy(docs[obligation_id])
        if target in ['text', 'both']:
            d['ask']['text'] = d['ask']['text'].replace('定めなければならない', '定める')
        if target in ['say', 'both']:
            segment = next(s for s in d['segments'] if s['role'] == 'ask')
            segment['say'] = segment['say'].replace('定めなければならない', '定める')
        errors = audit(d, questions[obligation_id], manifest)
        targets = ['text', 'say'] if target == 'both' else [target]
        controls['dropped_ask_obligation_' + target] = all('ask.protected_terms.' + t in errors for t in targets)
    failures=sum(r['status']=='fail' for r in results)+len(m_errors)+sum(not v for v in controls.values())
    out=dict(unitId=manifest['unitId'],checked_at=datetime.datetime.now(datetime.timezone.utc).isoformat(),scope='script_json_only',status='pass' if failures==0 else 'fail',source_revision=manifest['source_revision'],source_blob_sha256=hashlib.sha256(blob).hexdigest(),checker_sha256=sha(Path(__file__)),manifest_sha256=sha(ROOT/'manifest.json'),command='python video-scripts/mankan-2025a-gakka-full/check.py'+(' --source-git '+args.source_git if args.source_git else ''),question_count=len(results),pass_count=sum(r['status']=='pass' for r in results),failure_count=failures,manifest_errors=m_errors,checks=['必須項目と型（非該当のconditions・error_span・choice_labelは空を許容）','原文・全選択肢・正答をsource_revisionのdata/questionsと照合','source_ref網羅と実際の原文断片・発話の完全性','生記号と未変換英字','公式番号とデータラベルの対応・発表番号・verdict','title形式・20字以内・禁止語・中立な名詞句一覧との照合','ask本文・発話60字以内・極性と可否義務語の原文照合・法令名・選択数','役割順序・画面依存語・図の案内・3秒の台本文言なし'],negative_controls=controls,limitations=['文字列検査は音声合成後の読み違い・無音・BGM・画面を検証しない。','中立性はあらかじめ選定した話題名と禁止語で検査する。意味や法的妥当性を自動で証明するものではない。','別モデルによるR5 F-1〜F-3査読、VOICEVOX query照合及び合成後の検査はこの台本作成タスクには含めていない。'],questions=results)
    (ROOT/'check.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({k:out[k] for k in ['status','question_count','pass_count','failure_count','manifest_errors']},ensure_ascii=False))
    for r in results:
        if r['errors']: print(r['question_id'],r['errors'])
    return 0 if not failures else 1

if __name__ == '__main__':
    sys.exit(main())
