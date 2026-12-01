#!/usr/bin/env python3
"""Static reading checks. Run from any directory; writes only this unit/check.json.

Uses the manifest's immutable origin/main revision and brief revision. No network,
dependencies, Git writes, app changes, audio synthesis, or build are required.
Empty conditions and null refs/labels/error spans mean 'not applicable', not missing
content. Explanatory text is not a substitute for checking synthesized audio.
"""
import collections
import datetime
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import unicodedata

UNIT = Path(__file__).resolve().parent
ROOT = UNIT.parents[1]
ROLES = set('title figure_notice prompt condition figure_overview choice ask reveal reason summary recap opening_note cta'.split())
CODES = set('format label number_unit formula figure oral_reference oral_syntax'.split())
PROTECTED = re.compile(r'正しい|誤っている|不適切|適切|できない|できる|しなければならない|してはならない|以上|超える|未満|以下|以前|以後|のみ|限り|必ず|原則|例外|除く|ただし|全て|いずれか|少なくとも')
RAW = re.compile(r'[⇒→←↔≦≧≤≥<>Ωω①-⑳㉑-㊿○×％%㎡²³_=/\\+*\[\]{}()（）「」『』]|[A-Za-z０-９0-9]|(?<=[一二三四五六七八九十])・(?=[一二三四五六七八九零])')


def read_json(path):
    return json.loads(path.read_text())


def git(*args):
    return subprocess.check_output(['git', '-C', str(ROOT), *args], text=True)


def jpnum(value):
    value = int(value)
    if value == 0:
        return '零'
    if value >= 10000:
        return jpnum(value // 10000) + '万' + (jpnum(value % 10000) if value % 10000 else '')
    result = ''
    for power, suffix in [(1000, '千'), (100, '百'), (10, '十')]:
        digit, value = divmod(value, power)
        if digit:
            result += ('' if digit == 1 else '零一二三四五六七八九'[digit]) + suffix
    return result + ('零一二三四五六七八九'[value] if value else '')


def approved_reading(raw):
    """Allowed, explicit orthographic conversions, not free paraphrase.

    Comparing full source segments through this specification detects text omitted
    within a claimed source_ref, rather than checking refs alone.
    """
    text = re.sub(r'\s+', '', unicodedata.normalize('NFKC', raw))
    replacements = [('㎡', '平方メートル'), ('m2', '平方メートル'), ('m²', '平方メートル'),
                    ('○年', 'まる年'), ('%', 'パーセント'), ('IT', 'アイティー'),
                    ('NPO', 'エヌピーオー'), ('POG', 'ピーオージー'),
                    ('SRC', '鉄骨鉄筋コンクリート'), ('RC', '鉄筋コンクリート'),
                    ('A', 'エー'), ('B', 'ビー')]
    for literal, spoken in replacements:
        text = text.replace(literal, spoken)
    text = re.sub(r'([0-9]+)\.([0-9]+)', lambda m: jpnum(m[1]) + '点' + ''.join('零一二三四五六七八九'[int(c)] for c in m[2]), text)
    text = re.sub(r'([1-4])つ', lambda m: ['', 'ひとつ', 'ふたつ', 'みっつ', 'よっつ'][int(m[1])], text)
    text = re.sub(r'[0-9]+', lambda m: jpnum(m[0]), text)
    text = text.replace('・', '、')
    text = re.sub(r'(?<=[一二三四五六七八九十百千零])、(?=[一二三四五六七八九零]+倍)', '点', text)
    for literal in '()':
        text = text.replace(literal, '、')
    for literal in '「」『』':
        text = text.replace(literal, '')
    return re.sub('、{2,}', '、', text).strip('、')


def validate_question(doc, q, first=False, last=False):
    errors = []

    def require(condition, detail):
        if not condition:
            errors.append(detail)

    for key in ['question_id', 'source_revision', 'source', 'original', 'ask', 'segments', 'explanations']:
        require(bool(doc.get(key)), 'empty_or_missing:' + key)
    if errors:
        return errors
    original, source = doc['original'], doc['source']
    require(doc['question_id'] == q['id'], 'question_id')
    for key, data_key in [('paper_url', 'sourcePdfUrl'), ('answer_url', 'sourceAnswerUrl'), ('law_reference_date', 'lawReferenceDate')]:
        require(bool(source.get(key)) and source.get(key) == q[data_key], 'source:' + key)
    require(original.get('prompt') == q['question'], 'original_prompt_mismatch')
    require(isinstance(original.get('conditions'), list), 'original_conditions_type')
    expected_choices = [{'label_official': str(i + 1), 'text': text} for i, text in enumerate(q['choices'].values())]
    require(original.get('choices') == expected_choices, 'original_choices_order_text_labels')
    label = str(q['officialAnswerNumber'])
    mapping = dict(zip(q['choices'], ['1', '2', '3', '4']))
    require(mapping[q['answer']] == label == original.get('answer_official_label'), 'official_answer_label')
    require(doc.get('label_mapping', {}).get('data_answer') == q['answer'], 'data_answer_label')
    require(doc.get('label_mapping', {}).get('choices') == mapping, 'data_official_mapping')
    question_text = re.sub(r'\s+', '', q['question'])
    direction = 'incorrect' if re.search('誤っている|不適切|適当でない', question_text) else 'correct'
    selection = 'count' if 'いくつ' in q['question'] else 'one'
    require(doc['ask'].get('direction') == direction, 'ask_direction')
    require(doc['ask'].get('selection') == selection, 'ask_selection')
    require(bool(doc['ask'].get('text')) and doc['ask']['text'] in re.sub(r'\s+', '', q['question']), 'ask_exact_excerpt')
    segments = doc['segments']
    ids = [s.get('id') for s in segments]
    require(len(set(ids)) == len(ids), 'duplicate_segment_id')
    for seg in segments:
        for key in ['id', 'role', 'source_ref', 'say', 'transform_codes', 'choice_label']:
            require(key in seg, 'segment_missing:' + str(seg.get('id')) + ':' + key)
        require(bool(seg.get('say', '').strip()), 'empty_say:' + str(seg.get('id')))
        require(seg.get('role') in ROLES, 'invalid_role')
        require(bool(seg.get('transform_codes')) and set(seg.get('transform_codes', [])) <= CODES, 'transform_codes')
        require(not RAW.search(seg.get('say', '')), 'raw_symbol:' + str(seg.get('id')))
        require(not any(unicodedata.category(c).startswith('S') for c in seg.get('say', '')), 'unicode_symbol:' + str(seg.get('id')))
        require(not re.search(r'この図|ここを見|こちらを見|下の表|赤いところ', seg.get('say', '')), 'screen_dependent:' + str(seg.get('id')))
        require(not re.search(r'考える間|三秒|3秒|少し考え|考えてみましょう', seg.get('say', '')), 'spoken_thinking_pause')
    roles = [s.get('role') for s in segments]
    for role in ['title', 'prompt', 'ask', 'reveal', 'reason', 'summary']:
        require(role in roles, 'missing_role:' + role)
    if errors:
        return errors
    reveal_index = roles.index('reveal')
    require(roles.count('ask') == roles.count('reveal') == 1, 'ask_reveal_count')
    require(roles.index('ask') == reveal_index - 1, 'ask_reveal_order')
    require(all(s['role'] not in ['reason', 'summary'] for s in segments[:reveal_index]), 'pre_answer_reason')
    for role, allowed in [('opening_note', first), ('cta', last)]:
        require((role in roles) == allowed, 'program_position:' + role)
    prompt_segments = [s for s in segments[:reveal_index] if s.get('source_ref') == 'prompt' and s['role'] in ['prompt', 'condition']]
    require(''.join(s.get('source_text', '') for s in prompt_segments) == original['prompt'], 'prompt_source_full_coverage')
    for seg in prompt_segments:
        raw = seg.get('source_text', '')
        spoken = '記述' + raw[0] + '。' + raw[2:] if re.match('[アイウエ] ', raw) else raw
        require(seg['say'] == approved_reading(spoken), 'prompt_full_reading:' + seg['id'])
    choices = [s for s in segments[:reveal_index] if s['role'] == 'choice']
    require([s['choice_label'] for s in choices] == ['1', '2', '3', '4'], 'spoken_choice_order')
    for choice, seg in zip(expected_choices, choices):
        raw, choice_label = choice['text'], choice['label_official']
        require(seg.get('source_ref') == 'choices[' + choice_label + ']', 'choice_source_ref')
        require(seg.get('source_text') == raw, 'choice_source_text')
        spoken = '記述' + raw.replace('、', 'と、記述') if re.fullmatch('[アイウエ]、[アイウエ]', raw) else raw
        require(seg['say'] == approved_reading(choice_label + '番。' + spoken), 'choice_full_reading:' + choice_label)
        canonical = re.sub(r'\s+', '', raw)
        for word, count in collections.Counter(PROTECTED.findall(canonical)).items():
            require(seg['say'].count(word) >= count, 'protected_word:' + choice_label + ':' + word)
    require(roles.index('ask') > max(i for i, role in enumerate(roles) if role == 'choice'), 'choices_then_ask')
    reveal = segments[reveal_index]
    require(reveal['choice_label'] == label and reveal['say'].startswith('正解は' + jpnum(label) + '番。'), 'spoken_answer_label')
    require(reveal.get('source_ref') == 'choices[' + label + ']', 'reveal_source_ref')
    require([e.get('choice_label') for e in doc['explanations']] == ['1', '2', '3', '4'], 'all_choice_judgements')
    by_id = {s['id']: s for s in segments}
    grouped = bool(doc.get('statement_judgements'))
    for entry in doc['explanations']:
        choice_label = entry['choice_label']
        is_answer = choice_label == label
        verdict = ('correct' if is_answer else 'incorrect') if grouped or direction == 'correct' else ('incorrect' if is_answer else 'correct')
        require(entry.get('verdict') == verdict, 'verdict:' + choice_label)
        raw = expected_choices[int(choice_label) - 1]['text']
        require(bool(entry.get('judgement_span')) and entry['judgement_span'] in raw, 'judgement_span:' + choice_label)
        if verdict == 'incorrect':
            require(bool(entry.get('error_span')) and entry['error_span'] in raw, 'error_span:' + choice_label)
        else:
            require(entry.get('error_span') is None, 'correct_choice_error_span:' + choice_label)
        require(entry.get('reason_mode') in ['detailed', 'brief', 'omitted_trivial'], 'reason_mode:' + choice_label)
        require(entry.get('covered_by') in by_id and by_id[entry['covered_by']]['role'] == 'reason', 'covered_by:' + choice_label)
    if grouped:
        statements = re.findall(r'(?m)^([アイウエ]) ', q['question'])
        entries = doc['statement_judgements']
        require([e['statement_label'] for e in entries] == statements, 'all_statement_judgements')
        chosen = [e['statement_label'] for e in entries if (e['verdict'] == 'correct') == (direction == 'correct')]
        selected_text = q['choices'][q['answer']]
        if selection == 'count':
            expected_count = 0 if selected_text == 'なし' else int(unicodedata.normalize('NFKC', selected_text).replace('つ', ''))
            require(len(chosen) == expected_count, 'statement_count_vs_answer')
        else:
            require('、'.join(chosen) == selected_text, 'statement_combination_vs_answer')
        for entry in entries:
            require(entry.get('covered_by') in by_id, 'statement_reason_ref')
            require(entry.get('judgement_span', '') in q['question'], 'statement_judgement_span')
    if q.get('hasImage'):
        require('figure_notice' in roles and 'figure_overview' in roles, 'figure_notice_overview')
        require(any(s['say'] == '次は図の問題です。画面を見られる方は図をご覧ください。' for s in segments if s['role'] == 'figure_notice'), 'figure_notice_text')
    return errors


def main():
    manifest = read_json(UNIT / 'manifest.json')
    rev, brief = manifest['source_revision'], manifest['brief_revision']
    data = json.loads(git('show', rev + ':' + manifest['source_path']))
    data = {q['id']: q for q in data}
    cloud = json.loads(git('show', brief + ':ops/video/cloud-units.json'))
    canonical = next(u for u in cloud['@kakomon-ai-money'] if u['unitId'] == manifest['unitId'])
    errors, results = [], []
    for field in ['unitId', 'channel', 'questionIds', 'created_at', 'source_revision']:
        if not manifest.get(field):
            errors.append('manifest_required:' + field)
    if manifest['questionIds'] != canonical['questionIds'] or manifest['channel'] != canonical['channelHandle']:
        errors.append('manifest_canonical_order_channel')
    expected = {q + '.json' for q in manifest['questionIds']}
    actual = {p.name for p in (UNIT / 'reading').glob('*.json')}
    if actual != expected:
        errors.append('reading_file_set_mismatch')
    for i, qid in enumerate(manifest['questionIds']):
        path = UNIT / 'reading' / (qid + '.json')
        try:
            doc = read_json(path)
            found = validate_question(doc, data[qid], i == 0, i == len(expected) - 1)
            if doc['source_revision'] != rev:
                found.append('source_revision_mismatch')
        except (OSError, ValueError, KeyError, TypeError, IndexError) as exc:
            found = [type(exc).__name__ + ':' + str(exc)]
        results.append({'question_id': qid, 'status': 'fail' if found else 'pass', 'errors': found,
                        'sha256': hashlib.sha256(path.read_bytes()).hexdigest() if path.exists() else None})
    failures = len(errors) + sum(len(r['errors']) for r in results)
    result = {'unitId': manifest['unitId'], 'checked_at': datetime.datetime.now(datetime.timezone.utc).isoformat(),
              'source_revision': rev, 'brief_revision': brief, 'status': 'fail' if failures else 'pass',
              'question_count': len(results), 'passed': sum(r['status'] == 'pass' for r in results),
              'failure_count': failures, 'errors': errors,
              'checks': ['required_fields', 'canonical_ids_order_channel', 'immutable_original_text_and_sources',
                         'prompt_and_all_choices_source_ref_coverage', 'full_reading_against_explicit_transformations',
                         'protected_words', 'raw_symbols_in_say', 'official_and_data_answer_labels',
                         'all_choice_and_statement_verdicts', 'ask_reveal_role_order', 'no_spoken_thinking_pause',
                         'screen_dependency_patterns', 'figure_notice_if_applicable'],
              'not_performed': ['VOICEVOX query inspection', 'audio synthesis and ASR', 'video checks', 'independent model review'],
              'notes': ['原文と正答はsource_revisionの問題データに照合。公式PDFの1〜4とデータのア〜エの対応も照合。',
                        'conditionsの空配列と、非該当のsource_ref・choice_label・error_spanのnullは許容。',
                        '全文読みの照合は明示的な文字変換との一致検査であり、音声の読みや解説の意味の自動保証ではない。',
                        '考える間はkitが挿入するため、台本に待ち時間や合図の発話を置かない。'],
              'results': results}
    (UNIT / 'check.json').write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps({k: result[k] for k in ['status', 'question_count', 'passed', 'failure_count']}, ensure_ascii=False))
    for row in results:
        if row['errors']:
            print(row['question_id'], row['errors'])
    return bool(failures)


if __name__ == '__main__':
    sys.exit(main())
