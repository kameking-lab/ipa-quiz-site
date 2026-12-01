#!/usr/bin/env python3
"""台本の静的検査。実行: python3 video-scripts/yakuzaishi-2026a-practical-part2-full/check.py
原典はmanifestのsource_revisionから読み、作業ツリーの問題データに依存しない。
音声合成、ASR、映像検査、事実の査読はこの検査では実行しない。
"""
import collections
import datetime
import json
from pathlib import Path
import re
import subprocess
import sys
import unicodedata

BASE = Path(__file__).resolve().parent
ROOT = BASE.parents[1]
ROLES = set('title figure_notice prompt condition figure_overview choice ask reveal reason summary recap opening_note cta'.split())
TRANSFORMS = set('format label number_unit formula figure oral_reference oral_syntax'.split())
RAW = re.compile(r'[A-Za-z⇒→←≦≧≤≥ΩΩ①-⑳Ⅰ-Ⅻⅰ-ⅻ²³μ℃％%/|<>=+*÷≒]')
PROTECTED = re.compile(r'できない|できる|しなければならない|してはならない|しなくてもよい|以上|超える|未満|以下|以前|以後|のみ|限り|必ず|原則|例外|除く|ただし|全て|いずれか|少なくとも|正しい|誤っている|適切|不適切|適当でない|妥当でない|該当しない|含まれない')


def git(*args):
    return subprocess.check_output(['git', '-C', str(ROOT), *args], text=True)


def nonempty(x):
    return x is not None and (bool(x.strip()) if isinstance(x, str) else bool(x))


def numbers(s):
    # Digits inside identifiers are read as part of their names, not quantities.
    s = re.sub(r'UGT1A1|5-HT[13]F?|NK1|HbA1c', '', s)
    s = unicodedata.normalize('NFKC', s.replace('m²', '平方メートル'))
    s = re.sub(r'(?<=\d),(?=\d{3}(?:\D|$))', '', s)
    return collections.Counter(re.findall(r'\d+(?:\.\d+)?', s))


def check_question(d, q, manifest):
    failures, warnings = [], []
    def require(ok, name):
        if not ok:
            failures.append(name)
    for k in ['question_id', 'source_revision', 'source', 'original', 'ask', 'segments', 'explanations']:
        require(nonempty(d.get(k)), 'required:' + k)
    if failures:
        return failures, warnings
    require(d['question_id'] == q['id'], 'question_id')
    require(d['source_revision'] == manifest['source_revision'], 'source_revision')
    orig, segs = d['original'], d['segments']
    keys = list(q['choices'])
    labels = [str(i + 1) for i in range(len(keys))]
    answers = q['answer'] if isinstance(q['answer'], list) else [q['answer']]
    correct_labels = [str(keys.index(a) + 1) for a in answers]
    answer = ','.join(correct_labels)
    require(orig.get('prompt') == q['question'], 'original_prompt_matches_data')
    require(isinstance(orig.get('conditions'), list), 'conditions_array')
    choices = [{'label_official': label, 'text': q['choices'][key]} for label, key in zip(labels, keys)]
    require(orig.get('choices') == choices, 'original_choices_match_data')
    require(orig.get('answer_official_label') == answer, 'official_answer_matches_data')
    # Some source records use a compact string such as "23" for choices 2 and 3.
    official = q.get('officialAnswerNumber', '').replace(',', '').replace(' ', '')
    require(official == ''.join(correct_labels), 'data_answer_fields_consistent')
    for k, data_key in [('paper_url', 'sourcePdfUrl'), ('answer_url', 'sourceAnswerUrl')]:
        require(nonempty(d['source'].get(k)), 'source_required:' + k)
        require(d['source'].get(k) == q[data_key], 'source_matches_data:' + k)
    if '未確認' in d['source'].get('law_reference_date', ''):
        warnings.append('法令の統一基準日が未確認。公表年を代用せず、冒頭に告知。')
    ask = d['ask']
    require(nonempty(ask.get('text')) and ask['text'] in q['question'], 'ask_original_excerpt')
    require(ask.get('direction') == 'correct', 'ask_direction')
    require(ask.get('selection') == ('one' if len(answers) == 1 else 'all'), 'ask_selection')
    require(ask.get('required_selections') == len(answers), 'ask_required_selections')
    require(bool(re.search(r'[１２12]つ選べ。$', ask.get('text', ''))), 'ask_includes_selection_count')
    require(len({s.get('id') for s in segs}) == len(segs), 'unique_segment_ids')
    for s in segs:
        sid = s.get('id', '?')
        for k in ['id', 'role', 'source_ref', 'say', 'transform_codes']:
            require(nonempty(s.get(k)), sid + ':required:' + k)
        require(s.get('role') in ROLES, sid + ':allowed_role')
        require(set(s.get('transform_codes', [])) <= TRANSFORMS, sid + ':allowed_transform_codes')
        say = s.get('say', '')
        require(not RAW.search(say), sid + ':unconverted_symbol_or_latin')
        require(not any(unicodedata.category(c) in ['Sm', 'Sc', 'So'] for c in say), sid + ':unicode_symbol')
        require(not re.search(r'この図の|ここを見て|下の表|こちらを', say), sid + ':screen_only_reference')
        require(not re.search(r'3秒|三秒|考えてください|考える時間', say), sid + ':kit_pause_must_not_be_spoken')
    require(any(s['role'] == 'prompt' and s['source_ref'] == 'prompt' for s in segs), 'source_ref:prompt')
    ps = ''.join(s['say'] for s in segs if s['role'] == 'prompt')
    require(not (numbers(q['question']) - numbers(ps)), 'prompt_numeric_coverage')
    for word, count in collections.Counter(PROTECTED.findall(q['question'])).items():
        require(ps.count(word) >= count, 'prompt_protected_word:' + word)
    cs = [s for s in segs if s['role'] == 'choice']
    require([s.get('choice_label') for s in cs] == labels, 'all_choices_in_original_order')
    for s, c in zip(cs, choices):
        label = c['label_official']
        require(s['source_ref'] == 'choices[' + label + ']', 'source_ref:choices[' + label + ']')
        require(s['say'].startswith(label + '番。'), 'spoken_choice_label:' + label)
        content = s['say'].split('番。', 1)[-1]
        numeric_source = c['text']
        if q['qNumber'] == 340:
            numeric_source = d['figures'][0]['rows'][int(label) - 1]
        require(not (numbers(numeric_source) - numbers(content)), 'choice_numeric_coverage:' + label)
        for word, count in collections.Counter(PROTECTED.findall(c['text'])).items():
            require(content.count(word) >= count, 'choice_protected_word:' + label + ':' + word)
    require(len({s['say'].split('番。', 1)[-1] for s in cs}) == len(cs), 'distinct_spoken_choices')
    for i, cond in enumerate(orig['conditions']):
        matching = [s for s in segs if s['source_ref'] == f'conditions[{i}]']
        require(bool(matching), 'source_ref:conditions[' + str(i) + ']')
        require(not (numbers(cond) - numbers(''.join(s['say'] for s in matching))), 'condition_numeric_coverage:' + str(i))
    reveal = [s for s in segs if s['role'] == 'reveal']
    require(len(reveal) == 1, 'one_reveal')
    if reveal:
        require(reveal[0].get('choice_label') == answer, 'reveal_label')
        require(reveal[0]['say'].startswith('正解は' + 'と'.join(x + '番' for x in correct_labels) + '。'), 'spoken_reveal_labels')
    expl = d['explanations']
    require([e.get('choice_label') for e in expl] == labels, 'all_choices_judged')
    for e, c in zip(expl, choices):
        label = c['label_official']
        is_correct = label in correct_labels
        for k in ['choice_label', 'verdict', 'judgement_span', 'reason_mode', 'covered_by']:
            require(nonempty(e.get(k)), 'explanation_required:' + label + ':' + k)
        require(e.get('verdict') == ('correct' if is_correct else 'incorrect'), 'verdict_matches_answer:' + label)
        require(e.get('judgement_span', '') in c['text'], 'judgement_span_from_source:' + label)
        require('error_span' in e and (e['error_span'] is None if is_correct else nonempty(e['error_span']) and e['error_span'] in c['text']), 'error_span:' + label)
        require(e.get('reason_mode') in ['detailed', 'brief', 'omitted_trivial'], 'reason_mode:' + label)
        require(any(s['id'] == e.get('covered_by') and s['role'] == 'reason' for s in segs), 'covered_by_reason:' + label)
    seq = [s['role'] for s in segs]
    require(max(i for i, role in enumerate(seq) if role == 'choice') < seq.index('ask') < seq.index('reveal') < seq.index('reason') < seq.index('summary'), 'reading_sequence')
    if q.get('hasImage'):
        require(any(s['role'] == 'figure_notice' and s['say'] == '次は図の問題です。画面を見られる方は図をご覧ください。' for s in segs), 'figure_notice')
        require(any(s['role'] == 'figure_overview' and nonempty(s['say']) for s in segs), 'figure_overview')
        require(bool(d.get('figures')), 'figure_metadata')
    for f in d.get('figures', []):
        require(f.get('kind') in ['diagram', 'table', 'formula'], 'figure_kind')
        require(f.get('audio_mode') == ('overview' if f['kind'] == 'diagram' else 'full'), 'figure_audio_mode')
        for row in f.get('rows', []):
            read = ''.join(s['say'] for s in segs if s['role'] in ['condition', 'choice'])
            require(not (numbers(row) - numbers(read)), 'figure_table_numeric_coverage')
        if f.get('unread_details'):
            warnings.append('図のoverviewで省略した細部: ' + '、'.join(f['unread_details']))
    for e in d.get('evidence', []):
        require(nonempty(e.get('claim')) and nonempty(e.get('source')), 'evidence_required')
    for s in d.get('symbols', []):
        require(all(nonempty(s.get(k)) for k in ['literal', 'meaning', 'reading']), 'symbols_required')
    return failures, warnings


def main():
    m = json.loads((BASE / 'manifest.json').read_text())
    data = {}
    for p in m['source_paths']:
        for q in json.loads(git('show', m['source_revision'] + ':' + p)):
            data[q['id']] = q
    units = json.loads(git('show', m['brief_revision'] + ':ops/video/cloud-units.json'))
    unit = next(u for u in units[m['channel']] if u['unitId'] == m['unitId'])
    global_failures = []
    for k in ['unitId', 'channel', 'questionIds', 'created_at', 'source_revision']:
        if not nonempty(m.get(k)):
            global_failures.append('manifest_required:' + k)
    if m['questionIds'] != unit['questionIds']:
        global_failures.append('manifest_question_order')
    paths = {p.stem: p for p in (BASE / 'reading').glob('*.json')}
    if set(paths) != set(unit['questionIds']):
        global_failures.append('question_files_match_unit')
    results = []
    for qid in m['questionIds']:
        try:
            d = json.loads(paths[qid].read_text())
            failures, warnings = check_question(d, data[qid], m)
        except (KeyError, ValueError, TypeError, IndexError) as e:
            failures, warnings = ['invalid_json_or_schema:' + str(e)], []
        results.append({'question_id': qid, 'status': 'fail' if failures else 'pass', 'failures': failures, 'warnings': warnings})
    failed = sum(bool(x['failures']) for x in results)
    report = {'unitId': m['unitId'], 'checked_at': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'source_revision': m['source_revision'], 'brief_revision': m['brief_revision'], 'status': 'fail' if failed or global_failures else 'pass', 'question_count': len(results), 'passed': len(results) - failed, 'failed': failed, 'warning_count': sum(len(x['warnings']) for x in results), 'global_failures': global_failures, 'checks': ['required_fields', 'original_matches_source_revision', 'source_ref_prompt_and_all_choices', 'numeric_and_protected_word_coverage', 'no_raw_symbols_in_say', 'official_answer_and_verdicts', 'figure_notice_and_table_values', 'sequence_and_kit_pause'], 'scope': '台本JSONの静的検査。source_ref網羅は意味の完全性の証明ではない。音声・映像の検査は未実施。', 'results': results}
    (BASE / 'check.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps({k: report[k] for k in ['status', 'question_count', 'passed', 'failed', 'warning_count']}, ensure_ascii=False))
    for r in results:
        if r['failures']:
            print(r['question_id'], r['failures'])
    return int(bool(failed or global_failures))


if __name__ == '__main__':
    sys.exit(main())
