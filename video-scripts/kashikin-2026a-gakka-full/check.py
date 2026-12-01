#!/usr/bin/env python3
"""Text-only checks for this unit. Run: python3 video-scripts/kashikin-2026a-gakka-full/check.py

Reads immutable source objects with git show; writes only this unit's check.json.
Empty conditions/transform lists and null source_ref/choice_label on generated
narration are intentional under R5 C. No audio/render checks are claimed.
"""
import collections
import datetime
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

BASE = Path(__file__).resolve().parent
REPO = BASE.parents[1]
DATA_PATH = 'data/questions/kashikin/2026-annual.json'
BRIEF = '5878e89f7ed48de00b80e3a51a2c5ea105fda62d'
ROLES = set('title figure_notice prompt condition figure_overview choice ask reveal reason summary recap opening_note cta'.split())
TRANSFORMS = set('format label number_unit formula figure oral_reference oral_syntax'.split())
FORBIDDEN_TITLE = re.compile(r'正解|答え|正しい|誤って|適切|不適切|区別する|比較する|読む|考える|選[ぶびべ]|当てはま|確認する|覚える|できる|できない|必要|不要|[①-⑳]|[a-dＡ-Ｄａ-ｄ]')
RAW_SYMBOLS = re.compile(r'[⇒→←↔≦≧≤≥Ω①-⑳○×±＋−÷＝<>~～〜%％/\\()（）「」・]|[Ａ-Ｚａ-ｚＡ-Ｄａ-ｄ]')
LAW_NAMES = ['貸金業法施行規則', '貸金業法', '出資の受入れ、預り金及び金利等の取締りに関する法律', '貸金業者向けの総合的な監督指針', '利息制限法', '民法', '破産法', '民事再生法', '犯罪による収益の移転防止に関する法律', '個人情報の保護に関する法律', '消費者契約法', '紛争解決等業務に関する規則', '会社計算規則', '企業会計原則']
DIGITS = '零一二三四五六七八九'

def number(n):
    n = int(n)
    if n == 0:
        return '零'
    if n >= 10000:
        return number(n // 10000) + '万' + (number(n % 10000) if n % 10000 else '')
    result = ''
    for divisor, unit in [(1000, '千'), (100, '百'), (10, '十')]:
        d, n = divmod(n, divisor)
        if d:
            result += (DIGITS[d] if d > 1 else '') + unit
    return result + (DIGITS[n] if n else '')


def expected_reading(text):
    """Only documented notation/oral transformations, with no free summarization."""
    text = text.translate(str.maketrans({chr(i): chr(i - 0xfee0) for i in range(0xff01, 0xff5f)}))
    for i, c in enumerate('①②③④', 1):
        text = text.replace(c, number(i) + '番')
    text = re.sub(r'(?<=\d),(?=\d)', '', text)
    text = re.sub(r'(?<=\d)\s+(?=\d)', '', text)
    text = re.sub(r'(?<=\d)\s+(?=[万年か週人個つ位割分号条項月日])', '', text)
    text = re.sub(r'第\s+(?=\d)', '第', text)
    text = re.sub(r'(\d+)\s*\.\s*(\d+)', lambda m: number(m[1]) + '点' + ''.join(DIGITS[int(c)] for c in m[2]), text)
    text = re.sub(r'\d+', lambda m: number(m[0]), text)
    text = text.replace('%', 'パーセント').replace('~', 'から').replace('～', 'から').replace('〜', 'から')
    for pair in ['a・b', 'a・c', 'b・c', 'b・d', 'c・d']:
        text = text.replace(pair, pair.replace('・', 'と'))
    letters = dict(zip('abcdABCD', ['エー', 'ビー', 'シー', 'ディー'] * 2))
    text = re.sub('[a-dA-D]', lambda m: letters[m[0]], text)
    for a, b in [('(', '、'), (')', '、'), ('「', ''), ('」', ''), ('・', '、')]:
        text = text.replace(a, b)
    return re.sub(r'\s+', '', text).replace('、。', '。').replace('。、', '。').replace('、、', '、')


def git_show(ref, path):
    return subprocess.check_output(['git', 'show', f'{ref}:{path}'], cwd=REPO)


def main():
    manifest = json.loads((BASE / 'manifest.json').read_text())
    revision = manifest['source_revision']
    questions = {q['id']: q for q in json.loads(git_show(revision, DATA_PATH))}
    # The checked-in remote ref is readable even where FETCH_HEAD is read-only.
    brief_units = json.loads(git_show(BRIEF, 'ops/video/cloud-units.json'))
    unit = next(u for u in brief_units['@kakomon-ai-money'] if u['unitId'] == BASE.name)
    rows, files, global_errors = [], [], []
    if manifest['questionIds'] != unit['questionIds'] or manifest['channel'] != '@kakomon-ai-money':
        global_errors.append('manifest unit order/channel mismatch')
    for key in ['unitId', 'channel', 'questionIds', 'created_at', 'source_revision']:
        if not manifest.get(key):
            global_errors.append('manifest missing ' + key)
    actual = {p.stem for p in (BASE / 'reading').glob('*.json')}
    if actual != set(unit['questionIds']):
        global_errors.append('reading files missing or extra')
    for qid in unit['questionIds']:
        path = BASE / 'reading' / (qid + '.json')
        errors, warnings, checks = [], [], {}
        def check(name, passed, detail=None):
            checks[name] = bool(passed)
            if not passed:
                errors.append({'check': name, 'detail': detail})
        try:
            d = json.loads(path.read_text())
            q = questions[qid]
            seg = d['segments']
            required = ['question_id', 'source_revision', 'source', 'original', 'ask', 'segments', 'explanations']
            check('required_fields', all(d.get(k) for k in required)
                  and all(d['source'].get(k) for k in ['paper_url', 'answer_url', 'law_reference_date'])
                  and all(d['ask'].get(k) for k in ['text', 'direction', 'selection'])
                  and bool(d['original'].get('prompt')) and 'conditions' in d['original']
                  and bool(d['original'].get('choices')) and bool(d['original'].get('answer_official_label')))
            check('source_revision', d['source_revision'] == revision and d['question_id'] == qid)
            check('source_urls_and_date', d['source']['paper_url'] == q['sourcePdfUrl']
                  and d['source']['answer_url'] == q['sourceAnswerUrl']
                  and d['source']['law_reference_date'] == q['lawReferenceDate'])
            labels = [str(i) for i in range(1, len(q['choices']) + 1)]
            expected_choices = [(str(i), k, v) for i, (k, v) in enumerate(q['choices'].items(), 1)]
            check('original_matches_data', d['original']['prompt'] == q['question']
                  and [(c['label_official'], c['label_data'], c['text']) for c in d['original']['choices']] == expected_choices)
            check('answer_label_matches_data', d['original']['answer_official_label'] == q['officialAnswerNumber']
                  and d['source']['label_mapping'][q['answer']] == q['officialAnswerNumber'])
            check('segment_fields', all(set(['id', 'role', 'source_ref', 'say', 'transform_codes', 'choice_label']) <= s.keys()
                  and s['id'] and s['say'].strip() and s['role'] in ROLES
                  and isinstance(s['transform_codes'], list) and set(s['transform_codes']) <= TRANSFORMS for s in seg)
                  and len({s['id'] for s in seg}) == len(seg))
            refs = {s['source_ref'] for s in seg if s['say'].strip()}
            needed = {'prompt'} | {f'choices[{l}]' for l in labels} | {f'conditions[{i}]' for i in range(len(d['original']['conditions']))}
            check('source_ref_coverage', needed <= refs, sorted(needed - refs))
            # Verify spoken content too: a present source_ref alone cannot prove coverage.
            prompts = [s for s in seg if s['role'] == 'prompt']
            check('prompt_source_text_coverage', [s['source_text'] for s in prompts if 'source_text' in s]
                  == [line for line in q['question'].split('\n') if line.strip()])
            expected_prompt = ''
            for line in q['question'].split('\n'):
                if line.strip():
                    line = line.replace('、解答欄にその番号をマークしなさい。', '。')
                    line = re.sub(r'^([ａｂｃｄ])\s+', r'記述\1。', line)
                    expected_prompt += expected_reading(line)
            check('prompt_full_reading', ''.join(s['say'] for s in prompts) == expected_prompt)
            choice_segments = [s for s in seg if s['role'] == 'choice']
            check('choice_order', [s['choice_label'] for s in choice_segments] == labels)
            expected_choice_says = []
            for i, (k, text) in enumerate(q['choices'].items(), 1):
                if re.fullmatch('[ａｂｃｄ]{2}', text):
                    text = 'と'.join(text)
                expected_choice_says.append(number(i) + '番。' + expected_reading(text))
            check('all_choices_full_reading', [s['say'] for s in choice_segments] == expected_choice_says)
            raw = [{'segment': s['id'], 'symbols': sorted(set(RAW_SYMBOLS.findall(s['say'])))} for s in seg if RAW_SYMBOLS.search(s['say'])]
            check('say_no_raw_symbols', not raw, raw)
            titles = [s['say'] for s in seg if s['role'] == 'title']
            n = q['qNumber']
            match = re.fullmatch(rf'問{n}。([^。]+)。', titles[0]) if len(titles) == 1 else None
            topic = match[1] if match else ''
            check('title_format', match is not None)
            check('title_topic_max20', bool(topic) and len(topic) <= 20)
            check('title_no_forbidden_words', bool(topic) and not FORBIDDEN_TITLE.search(topic))
            # Generic action phrases and sentence endings cannot pass as noun topics.
            check('title_noun_phrase', bool(topic) and not re.search(r'する|しよう|です|ます|とは|どれ|なもの|[?!？！]', topic))
            asks = [s['say'] for s in seg if s['role'] == 'ask']
            check('ask_text_max60', 0 < len(d['ask']['text']) <= 60)
            check('ask_say_max60', len(asks) == 1 and 0 < len(asks[0]) <= 60)
            check('ask_text_equals_say', asks == [d['ask']['text']])
            direction = 'incorrect' if '適切でないもの' in q['question'] else 'other' if '該当しないもの' in q['question'] else 'correct'
            protected = '適切でないもの' if direction == 'incorrect' else '該当しないもの' if direction == 'other' else '適切なもの'
            check('ask_direction_and_selection', d['ask']['direction'] == direction and protected in d['ask']['text']
                  and '一つだけ' in d['ask']['text']
                  and d['ask']['selection'] == ('count' if 'ものの個数' in q['question'] else 'one')
                  and ('個数' not in q['question'] or '個数' in d['ask']['text'])
                  and ('ものの組み合わせ' not in q['question'] or '組み合わせ' in d['ask']['text']))
            required_laws = [name for name in LAW_NAMES if name in q['question']]
            check('ask_preserves_law_names', all(name in d['ask']['text'] for name in required_laws), required_laws)
            reveals = [s for s in seg if s['role'] == 'reveal']
            check('reveal_matches_official_label', len(reveals) == 1 and reveals[0]['choice_label'] == q['officialAnswerNumber']
                  and reveals[0]['say'].startswith('正解は' + number(q['officialAnswerNumber']) + '番。'))
            roles = [s['role'] for s in seg]
            check('segment_order', max(i for i, r in enumerate(roles) if r == 'choice') < roles.index('ask') < roles.index('reveal')
                  and all(r in {'opening_note', 'title', 'figure_notice', 'prompt', 'condition', 'figure_overview', 'choice', 'ask'} for r in roles[:roles.index('reveal')])
                  and all(r in {'reveal', 'reason', 'summary', 'cta'} for r in roles[roles.index('reveal'):]))
            check('no_scripted_thinking_pause', not any(re.search(r'考える時間|考える間|三秒|3秒|pause', s['say'], re.I) for s in seg))
            check('explanations_complete', [e['choice_label'] for e in d['explanations']] == labels
                  and all(e.get('judgement_span') and e.get('reason_mode') in {'detailed', 'brief', 'omitted_trivial'}
                  and e.get('covered_by') in {s['id'] for s in seg if s['role'] == 'reason'} and 'error_span' in e for e in d['explanations']))
            expected_verdict = {l: ('incorrect' if l == q['officialAnswerNumber'] else 'correct') if direction == 'incorrect'
                                else ('correct' if l == q['officialAnswerNumber'] else 'incorrect') for l in labels}
            check('verdict_matches_question_direction', all(e['verdict'] == expected_verdict[e['choice_label']] for e in d['explanations']))
            check('evidence_present', bool(d.get('evidence')) and all(e.get('claim') and e.get('source', '').startswith('https://') for e in d['evidence']))
            check('figure_requirements', not q['hasImage'] or (any(s['role'] == 'figure_notice' and s['say'] == '次は図の問題です。画面を見られる方は図をご覧ください。' for s in seg)
                  and any(s['role'] == 'figure_overview' and s['say'].strip() for s in seg)))
            screen = [s['id'] for s in seg if s['role'] != 'figure_notice' and re.search(r'この図|ここを見て|こちらを|下の表|ご覧ください', s['say'])]
            check('no_screen_only_references', not screen, screen)
            rows.append(dict(question_id=qid, status='pass' if not errors else 'fail', checks=checks,
                             title=titles[0] if titles else None, topic_length=len(topic), ask_length=len(d['ask']['text']),
                             ask_say_lengths=[len(a) for a in asks], errors=errors, warnings=warnings))
            files.append(dict(path=str(path.relative_to(BASE)), sha256=hashlib.sha256(path.read_bytes()).hexdigest()))
        except (ValueError, KeyError, TypeError, OSError, IndexError) as exc:
            rows.append(dict(question_id=qid, status='fail', checks=checks, errors=errors + [str(exc)], warnings=warnings))
    counts = collections.Counter(row['status'] for row in rows)
    result = dict(unitId=BASE.name, checked_at=datetime.datetime.now(datetime.timezone.utc).isoformat(), source_revision=revision,
                  check_scope='台本JSONとテキスト。音声合成、ASR、映像、音量、公開の検査は対象外。',
                  status='pass' if counts['fail'] == 0 and not global_errors else 'fail',
                  summary=dict(question_count=len(rows), passed=counts['pass'], failed=counts['fail'],
                               errors=sum(len(r['errors']) for r in rows) + len(global_errors), warnings=sum(len(r['warnings']) for r in rows),
                               title_checked=len(rows), ask_checked=len(rows)),
                  global_errors=global_errors, notes=[
                      '空のconditions配列、正しい記述のerror_span=null、生成文のsource_ref=null等はR5 Cの用途に沿うため許容。',
                      'source_refの存在だけでなく、promptと全選択肢の発話を許可した読み替えと突合。保護語・数値を含む原文の読み落としも検査。',
                      '公式番号1〜4とデータキーア〜エの対応を照合。正誤の向きに従ってverdictも照合。',
                      'titleの形式・名詞句形式・20字上限・禁止語、ask本文と発話の60字上限・正誤語・法令名を全問検査。意味上のヒントの有無を文字数だけで保証するものではない。',
                      '問3・10・12は原文と公式正答を保ち、既存の解説だけにあった誤りを公式条文で確認して台本内で修正。'
                  ], results=rows, files=files)
    (BASE / 'check.json').write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps(dict(status=result['status'], **result['summary']), ensure_ascii=False))
    if result['status'] != 'pass':
        for row in rows:
            if row['errors']:
                print(row['question_id'], row['errors'])
        print('global_errors:', global_errors)
        return 1
    return 0

if __name__ == '__main__':
    sys.exit(main())
