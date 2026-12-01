#!/usr/bin/env python3
"""Validate this unit's scripts against the pinned Git sources (no dependencies).

Run: python3 video-scripts/sm-2025s-all-full/check.py [--source-git /path/to/bare.git]
Only check.json in this unit is written. Exit 1 means a source/reading failure.
Empty conditions, null choice_label outside choices, and null error_span for a
correct choice are intentional C-1 values, not missing required content.
"""

import argparse
import datetime
import hashlib
import json
from pathlib import Path
import re
import subprocess

BASELINE = 'b8dec90a0f5a4827b7d5310843a4f2707a8fa932'
OFFICIAL = {'am1': {1: 'ア', 11: 'イ', 21: 'ウ', 2: 'イ', 12: 'ウ', 22: 'ウ', 3: 'ウ', 13: 'イ', 23: 'イ', 4: 'ウ', 14: 'イ', 24: 'エ', 5: 'イ', 15: 'ウ', 25: 'イ', 6: 'ウ', 16: 'ア', 26: 'ウ', 7: 'ウ', 17: 'イ', 27: 'イ', 8: 'ウ', 18: 'イ', 28: 'エ', 9: 'イ', 19: 'エ', 29: 'ウ', 10: 'ア', 20: 'イ', 30: 'イ'}, 'am2': {1: 'イ', 11: 'イ', 21: 'エ', 2: 'ウ', 12: 'イ', 22: 'イ', 3: 'ウ', 13: 'ウ', 23: 'エ', 4: 'エ', 14: 'エ', 24: 'エ', 5: 'イ', 15: 'エ', 25: 'ウ', 6: 'ウ', 16: 'ア', 7: 'ウ', 17: 'ウ', 8: 'エ', 18: 'ア', 9: 'イ', 19: 'ア', 10: 'エ', 20: 'エ'}}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source-git', help='Git directory containing source_revision')
    args = parser.parse_args()
    unit = Path(__file__).resolve().parent
    manifest = json.loads((unit / 'manifest.json').read_text())
    git = ['git'] + (['--git-dir=' + args.source_git] if args.source_git else [])

    def show(revision, path):
        result = subprocess.run(git + ['show', revision + ':' + path],
                                capture_output=True, text=True)
        if result.returncode == 0:
            return result.stdout
        # A read-only .git may have older refs but identical question blobs.
        # Read only the exact blob recorded when fetching the pinned revision.
        blob = manifest.get('source_blob_ids', {}).get(path)
        if revision == manifest['source_revision'] and blob:
            return subprocess.check_output(git + ['show', blob], text=True)
        raise RuntimeError('Pinned source unavailable: ' + revision + ':' + path)

    source = {}
    for path in manifest['source_paths']:
        ts = show(manifest['source_revision'], path)
        source.update((q['id'], q) for q in json.loads(ts[ts.index('[\n'):ts.rindex(']') + 1]))
    brief = json.loads(show(manifest['brief_revision'], 'ops/video/cloud-units.json'))
    expected = next(u for group in brief.values() for u in group
                    if u['unitId'] == manifest['unitId'])
    global_failures = []
    for key in ['unitId', 'channel', 'questionIds', 'created_at', 'source_revision']:
        if not manifest.get(key):
            global_failures.append('manifest required: ' + key)
    datetime.datetime.fromisoformat(manifest['created_at'])
    if manifest['questionIds'] != expected['questionIds']:
        global_failures.append('manifest question order differs from cloud-units')
    if manifest['channel'] != expected['channelHandle']:
        global_failures.append('manifest channel differs from cloud-units')
    if manifest['exclusions'] != expected['exclusions']:
        global_failures.append('exclusions differ from cloud-units')
    actual = {p.stem for p in (unit / 'reading').glob('*.json')}
    if actual != set(expected['questionIds']):
        global_failures.append('reading files missing or extra: ' + str(actual ^ set(expected['questionIds'])))
    excluded = {q['questionId'] for q in expected['exclusions']['questions']}
    if actual & excluded:
        global_failures.append('excluded question present')

    roles = set('title figure_notice prompt condition figure_overview choice ask reveal reason summary recap opening_note cta'.split())
    codes = set('format label number_unit formula figure oral_reference oral_syntax'.split())
    raw_symbols = re.compile(r'[⇒⇐⇔→←↑↓≦≧≤≥≠≈≒①-⑳ΩΩµμ₀-₉⁰-⁹α-ωΑ-Ω<>＝=＋+×÷−*/|~～∧∨¬]|[\[\]{}()]|[,:;]')
    held = {q['question_id']: q for q in manifest['held']}
    released = {entry['question_id']: entry for entry in manifest.get('audit_released', [])}
    for qid, entry in released.items():
        text = show(entry['source_revision'], entry['data_path'])
        current = next(q for q in json.loads(text[text.index('[\n'):text.rindex(']') + 1]) if q['id'] == qid)
        source[qid] = current
    results = []
    for qid in expected['questionIds']:
        failures = []
        warnings = [w['detail'] for w in manifest.get('original_reading_warnings', [])
                    if w['question_id'] == qid]
        checks = dict.fromkeys(['required_fields', 'original_matches_source',
                               'source_refs_prompt_and_all_choices', 'no_raw_symbols_in_say',
                               'data_answer_label_match', 'official_answer_label_match',
                               'segment_order_and_figures'], True)

        def require(ok, check, message):
            if not ok:
                checks[check] = False
                failures.append(message)

        path = unit / 'reading' / (qid + '.json')
        try:
            d = json.loads(path.read_text())
            is_held = qid in held
            q = source[qid]
            for key in ['question_id', 'source_revision', 'source', 'original', 'ask', 'segments', 'explanations']:
                require(bool(d.get(key)), 'required_fields', 'required: ' + key)
            require(d['question_id'] == qid and d['source_revision'] == released.get(qid, {}).get('source_revision', manifest['source_revision']),
                    'original_matches_source', 'question ID or source revision mismatch')
            for key in ['paper_url', 'answer_url']:
                require(bool(d['source'].get(key)), 'required_fields', 'source.' + key)
            for key in ['text', 'direction', 'selection']:
                require(bool(d['ask'].get(key)), 'required_fields', 'ask.' + key)
            require(d['ask']['direction'] in ['correct', 'incorrect', 'other'] and
                    d['ask']['selection'] in ['one', 'all', 'count'], 'required_fields', 'invalid ask')
            original = dict(prompt=q['question'], conditions=[],
                            choices=[dict(label_official=k, text=v) for k, v in q['choices'].items()],
                            answer_official_label=q['answer'])
            require(d['original'] == original, 'original_matches_source', 'original differs from pinned data/questions')
            require(d['source']['paper_url'] == q['sourcePdfUrl'], 'original_matches_source', 'paper source differs')
            index = 0 if q['session'] == 'am1' else 1
            require(d['source']['answer_url'] == expected['answerUrlsFromData'][index],
                    'original_matches_source', 'answer source differs')
            ids = set()
            allowed_refs = {'prompt'} | {
                'conditions[' + str(i) + ']' for i in range(len(d['original']['conditions']))
            } | {'choices[' + label + ']' for label in q['choices']} | {
                f['id'] for f in d.get('figures', [])
            }
            for s in d['segments']:
                for key in ['id', 'role', 'source_ref', 'say', 'transform_codes']:
                    require(bool(s.get(key)), 'required_fields', s.get('id', '?') + ' required: ' + key)
                require('choice_label' in s and s['role'] in roles and s['id'] not in ids and
                        set(s['transform_codes']) <= codes, 'required_fields', 'invalid segment metadata: ' + s['id'])
                ids.add(s['id'])
                require(s['source_ref'] in allowed_refs,
                        'source_refs_prompt_and_all_choices', 'unknown source_ref: ' + s['id'])
                require(not raw_symbols.search(s['say']), 'no_raw_symbols_in_say', 'raw symbol: ' + s['id'])
            reveals = [i for i, s in enumerate(d['segments']) if s['role'] == 'reveal']
            require(len(reveals) == 1, 'required_fields', 'one reveal required')
            before = d['segments'][:reveals[0]]
            require(any(s['role'] == 'prompt' and s['source_ref'] == 'prompt' and s['say'].strip() for s in before),
                    'source_refs_prompt_and_all_choices', 'missing prompt reading')
            for i, condition in enumerate(d['original']['conditions']):
                require(bool(condition) and any(
                    s['role'] == 'condition' and s['source_ref'] == 'conditions[' + str(i) + ']'
                    and s['say'].strip() for s in before),
                    'source_refs_prompt_and_all_choices', 'missing condition reading: ' + str(i))
            choices = [s for s in before if s['role'] == 'choice']
            require([s['choice_label'] for s in choices] == list(q['choices']),
                    'source_refs_prompt_and_all_choices', 'choice labels missing, duplicated, or reordered')
            for label in q['choices']:
                require(any(s['source_ref'] == 'choices[' + label + ']' and s['choice_label'] == label and
                            s['say'].startswith(label + '。') and len(s['say']) > 2 for s in choices),
                        'source_refs_prompt_and_all_choices', 'missing choice reading: ' + label)
            reveal = d['segments'][reveals[0]]
            question_number = int(qid.rsplit('-q', 1)[1])
            official = manifest['official_answer_labels'][qid]
            require(official == OFFICIAL[q['session']][question_number],
                    'official_answer_label_match', 'answer differs from IPA official PDF')
            data_match = d['original']['answer_official_label'] == q['answer'] == reveal['choice_label']
            if is_held:
                checks['data_answer_label_match'] = False
                require(q['answer'] == held[qid]['data_label'] and official == held[qid]['official_label'] and
                        q['answer'] != official and bool(held[qid]['reason']),
                        'hold_record', 'hold reason or answer labels are inconsistent')
            else:
                require(data_match, 'data_answer_label_match',
                        'data answer/reveal mismatch')
            require(reveal['choice_label'] == official and reveal['say'].startswith('正解は' + official + '。') and
                    reveal['source_ref'] == 'choices[' + official + ']',
                    'official_answer_label_match', 'official answer/reveal mismatch')
            require([e['choice_label'] for e in d['explanations']] == list(q['choices']),
                    'required_fields', 'explanations must cover all choices in order')
            for e in d['explanations']:
                for key in ['choice_label', 'verdict', 'judgement_span', 'reason_mode', 'covered_by']:
                    require(bool(e.get(key)), 'required_fields', 'explanation required: ' + key)
                require('error_span' in e and e['judgement_span'] in q['choices'][e['choice_label']] and
                        e['reason_mode'] in ['detailed', 'brief', 'omitted_trivial'] and set(e['covered_by']) <= ids,
                        'required_fields', 'invalid explanation metadata: ' + e['choice_label'])
                require(e['verdict'] == ('correct' if e['choice_label'] == official else 'incorrect'),
                        'official_answer_label_match', 'explanation verdict differs from official: ' + e['choice_label'])
                if e['verdict'] == 'incorrect':
                    require(bool(e['error_span']) and e['error_span'] in q['choices'][e['choice_label']],
                            'required_fields', 'error_span must identify source text')
                if e['reason_mode'] != 'omitted_trivial':
                    require(any(s['id'] in e['covered_by'] and s['role'] == 'reason' for s in d['segments']),
                            'required_fields', 'missing spoken explanation')
            require(before[-1]['role'] == 'ask' and
                    not any(s['role'] in ['reveal', 'reason', 'summary', 'cta'] for s in before),
                    'segment_order_and_figures', 'invalid role placement before reveal')
            if d.get('figures'):
                notice = '次は図の問題です。画面を見られる方は図をご覧ください。'
                require(any(s['role'] == 'figure_notice' and s['say'] == notice for s in before) and
                        any(s['role'] == 'figure_overview' and s['say'] for s in before),
                        'segment_order_and_figures', 'figure notice or overview missing')
                for f in d['figures']:
                    require(f['audio_mode'] == ('overview' if f['kind'] == 'diagram' else 'full'),
                            'segment_order_and_figures', 'table/formula must use full mode')
            if q.get('hasImage'):
                require(bool(d.get('figures')), 'segment_order_and_figures', 'source image not handled')
            if d.get('answer_discrepancy'):
                warnings.append('原文データはエ、公式解答はウ。originalを保持し公式解答を発話。当該問の合成はデータ不一致の解消まで保留。')

            original_doc = json.loads(show(BASELINE, path.relative_to(unit.parent.parent).as_posix()))
            editable = {'reveal', 'reason', 'summary'}

            def protected(doc):
                return {key: (
                    [dict(seg, say=None) if seg['role'] in editable else seg for seg in value]
                    if key == 'segments' else value
                ) for key, value in doc.items()
                    if key not in {'explanations', 'visuals', 'imageUrls', 'original_pages'}}

            if qid in released:
                original_doc['source_revision'] = d['source_revision']
                original_doc['original']['answer_official_label'] = q['answer']
                original_doc.pop('answer_discrepancy', None)
                for segment in original_doc['segments']:
                    if segment['role'] == 'reveal':
                        segment.update(choice_label=q['answer'], source_ref=f"choices[{q['answer']}]")
            if is_held:
                require(d == original_doc, 'hold_record', 'a held script was changed')
            else:
                require(protected(d) == protected(original_doc),
                        'pre_answer_preserving', 'pre-answer narration, original, or segment metadata changed')
                require(all(a['say'] != b['say'] for a, b in zip(d['segments'], original_doc['segments'])
                            if a['role'] in editable), 'post_answer_rewrite', 'post-answer segment was not revised')
            if len(d['ask']['text']) > 60:
                warnings.append('元の問い直しが60字を超えるため、読み上げを保持。')
            require(d.get('imageUrls', []) == (q.get('imageUrls') or []),
                    'figure_asset', 'figure URLs differ from data')
            for url in d.get('imageUrls', []):
                require((unit.parent.parent / 'public' / url.lstrip('/')).is_file(),
                        'figure_asset', 'source image unavailable: ' + url)
            if q['session'] == 'am1' and question_number == 15:
                require(any(p['kind'] == 'figure' and (unit / p['path']).is_file()
                            for p in d.get('original_pages', [])), 'figure_asset', 'official diagram missing')
            eligible = {seg['id'] for seg in d['segments'] if seg['role'] in {'reason', 'summary', 'recap'}}
            used = set()
            visuals = d.get('visuals', [])
            for v in visuals:
                refs = v['after_segment'] if isinstance(v['after_segment'], list) else [v['after_segment']]
                require(bool(refs) and set(refs) <= eligible and not used.intersection(refs),
                        'visual_refs', 'invalid or overlapping slide targets')
                used.update(refs)
                rows = v['rows']
                require(1 <= len(rows) <= 4 and all(len(row) >= 2 and all(row) for row in rows),
                        'visual_rows', 'visual requires 1 to 4 short rows')
                if v['kind'] == 'calc':
                    require(bool(v.get('pinned_numbers')), 'visual_pins', 'calculation input values missing')
            needs_pins = {'am1': {1, 3, 4, 5, 6, 7, 18, 20, 29}, 'am2': {22}}
            if question_number in needs_pins[q['session']]:
                require(any(v.get('pinned_numbers') for v in visuals),
                        'visual_pins', 'required pinned inputs absent')
        except (OSError, ValueError, KeyError, IndexError, TypeError) as error:
            checks['required_fields'] = False
            failures.append(type(error).__name__ + ': ' + str(error))
        results.append(dict(question_id=qid, status='FAIL' if failures else 'HELD' if qid in held else 'PASS', checks=checks,
                            failures=failures, warnings=warnings,
                            sha256=hashlib.sha256(path.read_bytes()).hexdigest() if path.exists() else None))
    failed = sum(r['status'] == 'FAIL' for r in results)
    report = dict(unitId=manifest['unitId'], checked_at=datetime.datetime.now(datetime.timezone.utc).isoformat(),
                  source_revision=manifest['source_revision'], brief_revision=manifest['brief_revision'],
                  revision_baseline=BASELINE, held=manifest['held'],
                  status='FAIL' if failed or global_failures else 'PASS_WITH_HELD' if held else 'PASS',
                  scope='台本JSONの機械検査。source_ref網羅は意味の完全一致を保証しない。音声・かなquery・ASR・映像・別モデル査読は未実施。',
                  summary=dict(expected_questions=len(expected['questionIds']), checked_questions=len(results),
                               passed_questions=sum(r['status'] == 'PASS' for r in results), failed_questions=failed,
                               held_questions=sum(r['status'] == 'HELD' for r in results),
                               excluded_questions=len(excluded), global_failures=len(global_failures)),
                  global_failures=global_failures,
                  source_retrieval=manifest['source_retrieval'],
                  official_answer_verification=manifest['official_answer_verification'], results=results)
    (unit / 'check.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps(report['summary'], ensure_ascii=False))
    for r in results:
        for failure in r['failures']:
            print(r['question_id'] + ': ' + failure)
    return 1 if failed or global_failures else 0


if __name__ == '__main__':
    raise SystemExit(main())
