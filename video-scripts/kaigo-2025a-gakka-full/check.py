#!/usr/bin/env python3
"""台本JSONの静的検査。実行: python video-scripts/kaigo-2025a-gakka-full/check.py

source_revision の git object を読むため、ネットワーク・アプリ実行は不要。
意味の査読、VOICEVOX query、合成音声、映像の検査はこの検査の対象外。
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
RAW = re.compile(r'[⇒→←↑↓≦≧≤≥ΩΩ①-⑳❶-❿Ⅰ-Ⅻⅰ-ⅻ℃°%％/\\<>=+{}｛｝〜~]|[A-Za-zＡ-Ｚａ-ｚ]')
PROTECTED = re.compile(r'できない|できる|しなければならない|してはならない|しなくてもよい|以上|超える|未満|以下|以前|以後|のみ|限り|必ず|原則|例外|除く|ただし|全て|いずれか|少なくとも|正しい|誤っている|適切|不適切|適当でない|妥当でない|該当しない|含まれない')


def git(*args):
    return subprocess.check_output(['git', '-C', str(ROOT), *args], text=True)


def numbers(s):
    return collections.Counter(re.findall(r'\d+(?:\.\d+)?', unicodedata.normalize('NFKC', s)))


def nonempty(value):
    if isinstance(value, str):
        return bool(value.strip())
    return value is not None and (not isinstance(value, (str, list, dict)) or bool(value))


def validate(d, q, manifest):
    failures, warnings = [], []
    def require(ok, code):
        if not ok:
            failures.append(code)
    for key in ['question_id', 'source_revision', 'source', 'original', 'ask', 'segments', 'explanations']:
        require(nonempty(d.get(key)), 'required:' + key)
    if failures:
        return failures, warnings
    require(d['source_revision'] == manifest['source_revision'], 'source_revision')
    original = d['original']
    for key in ['prompt', 'choices', 'answer_official_label']:
        require(nonempty(original.get(key)), 'original_required:' + key)
    require(isinstance(original.get('conditions'), list), 'original_required:conditions_array')
    require(original.get('prompt') == q['question'], 'original_prompt_matches_data')
    require(original.get('conditions') == [], 'conditions_embedded_in_prompt')
    expected_choices = [{'label_official': str(i), 'text': c} for i, c in enumerate(q['choices'], 1)]
    require(original.get('choices') == expected_choices, 'original_choices_match_data')
    answer = str(q['officialAnswer'][0])
    require(original.get('answer_official_label') == answer, 'official_answer_label')
    for k in ['paper_url', 'answer_url']:
        require(nonempty(d['source'].get(k)), 'source:' + k)
    require(d['source']['paper_url'] == SOURCE['questionPdfs'][q['pdfFile']]['url'], 'paper_url')
    require(d['source']['answer_url'] == SOURCE['answerUrl'], 'answer_url')
    if q.get('lawSensitive'):
        require(nonempty(d['source'].get('law_reference_date')), 'law_reference_date')
    require(d['ask'].get('direction') == 'correct' and d['ask'].get('selection') == 'one', 'ask_direction_selection')
    require(d['ask'].get('text') in q['question'], 'ask_is_original_excerpt')
    require(bool(re.search(r'(?:最も)?(?:適切|正しい)な?ものを1つ選びなさい。', d['ask'].get('text', ''))), 'ask_polarity_and_count')
    segs = d['segments']
    ids = [s.get('id') for s in segs]
    require(len(ids) == len(set(ids)), 'unique_segment_ids')
    for s in segs:
        for key in ['id', 'role', 'source_ref', 'say', 'transform_codes']:
            require(nonempty(s.get(key)), s.get('id', '?') + ':required:' + key)
        require(s.get('role') in ROLES, 'allowed_role')
        require(set(s.get('transform_codes', [])) <= TRANSFORMS, 'allowed_transforms')
        require(not RAW.search(s.get('say', '')), s.get('id', '?') + ':unconverted_symbol_or_latin')
        require(not any(unicodedata.category(c) in ['Sm', 'Sc', 'So'] for c in s.get('say', '')), s.get('id', '?') + ':unicode_symbol')
        require(not re.search(r'この図の|ここを見て|下の表|こちらを', s.get('say', '')), s.get('id', '?') + ':screen_only_reference')
        require(not re.search(r'3秒|三秒|考えてください|考える時間', s.get('say', '')), s.get('id', '?') + ':pause_is_kit_responsibility')
    require(any(s['role'] == 'prompt' and s['source_ref'] == 'prompt' for s in segs), 'prompt_source_ref_coverage')
    choice_segs = [s for s in segs if s['role'] == 'choice']
    require([s.get('choice_label') for s in choice_segs] == [str(i) for i in range(1, 6)], 'choice_count_order_labels')
    for s, choice in zip(choice_segs, expected_choices):
        label = choice['label_official']
        require(s['source_ref'] == 'choices[' + label + ']', 'choice_source_ref:' + label)
        require(s['say'].startswith(label + '番。'), 'spoken_choice_label:' + label)
        # Values and protected words must occur in the same spoken choice as the source.
        ns = numbers(s['say'][len(label + '番。'):])
        require(not (numbers(choice['text']) - ns), 'choice_numeric_coverage:' + label)
        for word, count in collections.Counter(PROTECTED.findall(choice['text'])).items():
            require(s['say'].count(word) >= count, 'choice_protected:' + label + ':' + word)
    prompt_say = ''.join(s['say'] for s in segs if s['role'] == 'prompt')
    require(not (numbers(q['question']) - numbers(prompt_say)), 'prompt_numeric_coverage')
    for word, count in collections.Counter(PROTECTED.findall(q['question'])).items():
        require(prompt_say.count(word) >= count, 'prompt_protected:' + word)
    require(len(set(s['say'].split('番。', 1)[1] for s in choice_segs)) == len(choice_segs), 'distinct_spoken_choices')
    reveal = [s for s in segs if s['role'] == 'reveal']
    require(len(reveal) == 1 and reveal[0].get('choice_label') == answer, 'reveal_label')
    if reveal:
        require(reveal[0]['say'].startswith('正解は' + answer + '番。'), 'spoken_answer_label')
        require(choice_segs[int(answer) - 1]['say'].split('番。', 1)[1].rstrip('。') in reveal[0]['say'], 'revealed_answer_content')
    expl = d['explanations']
    require([e.get('choice_label') for e in expl] == [str(i) for i in range(1, 6)], 'explanation_coverage')
    for e, choice in zip(expl, expected_choices):
        label = choice['label_official']
        require(e.get('verdict') == ('correct' if label == answer else 'incorrect'), 'explanation_verdict:' + label)
        for k in ['choice_label', 'verdict', 'judgement_span', 'reason_mode', 'covered_by']:
            require(nonempty(e.get(k)), 'explanation_required:' + label + ':' + k)
        require(e.get('judgement_span', '') in choice['text'], 'judgement_span:' + label)
        require('error_span' in e and (e['error_span'] is None if label == answer else nonempty(e['error_span']) and e['error_span'] in choice['text']), 'error_span:' + label)
        require(e.get('reason_mode') in ['detailed', 'brief', 'omitted_trivial'], 'reason_mode:' + label)
        covered = next((s for s in segs if s['id'] == e.get('covered_by')), None)
        require(bool(covered and covered['role'] == 'reason'), 'covered_by:' + label)
    seq = [s['role'] for s in segs]
    require(max(i for i, role in enumerate(seq) if role == 'choice') < seq.index('ask') < seq.index('reveal') < seq.index('reason') < seq.index('summary'), 'role_sequence')
    require(all(s['role'] not in ['reason', 'summary', 'reveal'] for s in segs[:seq.index('ask')]), 'no_early_explanation')
    if q.get('choiceImages'):
        require(any(s['role'] == 'figure_notice' and s['say'] == '次は図の問題です。画面を見られる方は図をご覧ください。' for s in segs), 'figure_notice')
        require(any(s['role'] == 'figure_overview' and nonempty(s['say']) for s in segs), 'figure_overview')
        require(bool(d.get('figures')), 'figure_metadata')
        if d.get('figures'):
            figure_ids = {f.get('id') for f in d['figures']}
            require(any(s['role'] == 'figure_overview' and s['source_ref'] in figure_ids for s in segs), 'figure_source_ref')
    for figure in d.get('figures', []):
        require(nonempty(figure.get('id')), 'figure_required:id')
        require(figure.get('kind') in ['diagram', 'table', 'formula'], 'figure_kind')
        require(figure.get('audio_mode') in ['full', 'overview'], 'figure_audio_mode')
        require(figure.get('kind') == 'diagram' or figure.get('audio_mode') == 'full', 'table_formula_full')
    for symbol in d.get('symbols', []):
        for key in ['literal', 'meaning', 'reading']:
            require(nonempty(symbol.get(key)), 'symbol_required:' + key)
    for evidence in d.get('evidence', []):
        for key in ['claim', 'source']:
            require(nonempty(evidence.get(key)), 'evidence_required:' + key)
    return failures, warnings


if __name__ == '__main__':
    manifest = json.loads((BASE / 'manifest.json').read_text())
    SOURCE = json.loads(git('show', manifest['source_revision'] + ':' + manifest['source_path']))
    units = json.loads(git('show', manifest['brief_revision'] + ':ops/video/cloud-units.json'))
    unit = next(u for u in units[manifest['channel']] if u['unitId'] == manifest['unitId'])
    expected = unit['questionIds']
    global_failures = []
    for key in ['unitId', 'channel', 'questionIds', 'created_at', 'source_revision']:
        if not nonempty(manifest.get(key)):
            global_failures.append('manifest_required:' + key)
    if manifest['questionIds'] != expected:
        global_failures.append('manifest_question_order')
    paths = {p.stem: p for p in (BASE / 'reading').glob('*.json')}
    if set(paths) != set(expected):
        global_failures.append('missing_or_extra_question_files')
    result = []
    for qid in expected:
        q = next(q for q in SOURCE['questions'] if q['number'] == int(qid.rsplit('q', 1)[1]))
        try:
            d = json.loads(paths[qid].read_text())
            f, w = validate(d, q, manifest)
            if d['question_id'] != qid:
                f.append('question_id_matches_filename')
        except (KeyError, ValueError, TypeError, IndexError) as exc:
            f, w = ['parse_or_schema:' + str(exc)], []
        result.append({'question_id': qid, 'passed': not f, 'failures': f, 'warnings': w})
    failure_count = len(global_failures) + sum(len(r['failures']) for r in result)
    report = {
        'unitId': manifest['unitId'], 'checked_at': datetime.datetime.now(datetime.timezone.utc).isoformat(),
        'source_revision': manifest['source_revision'], 'brief_revision': manifest['brief_revision'],
        'checker': 'check.py', 'question_count': len(result),
        'passed_count': sum(r['passed'] for r in result), 'failure_count': failure_count,
        'status': 'passed' if failure_count == 0 else 'failed',
        'checks': ['required_fields', 'original_prompt_and_choices_equal_pinned_data', 'manifest_ids_and_order', 'source_ref_covers_prompt_and_all_choices', 'protected_words_and_numeric_values_per_source_part', 'raw_symbols_and_latin_in_say', 'official_and_spoken_answer_labels_and_content', 'explanation_verdicts_and_references', 'role_order', 'figure_notice_and_overview', 'no_screen_only_phrasing', 'no_scripted_thinking_pause'],
        'global_failures': global_failures,
        'warnings': [{'code': 'law_reference_date_unconfirmed', 'detail': '公式の法令基準日の明記を確認できなかったため、出題当時と記録。公表年や試験日を公式基準日として推定していない。'}],
        'scope': '台本JSONの静的検査。source_refの網羅は意味の完全性を単独で証明しない。別モデルのF-1〜F-3査読、VOICEVOX query照合、ASR、無音・音量・映像の検査は未実施。',
        'results': result,
    }
    (BASE / 'check.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps({k: report[k] for k in ['question_count', 'passed_count', 'failure_count', 'status']}, ensure_ascii=False))
    if failure_count:
        for r in result:
            if r['failures']:
                print(r['question_id'], r['failures'])
        sys.exit(1)
