#!/usr/bin/env python3
"""Check the unit's scripts against the pinned question data. No app dependencies.

Run: python video-scripts/chusho-kigyo-shindanshi-2026a-keiei-houmu-full/check.py
Optional: --source-git-dir /path/to/bare.git
Empty conditions and correct-choice error_span=null mean 'not applicable'.
This checks script data, not speech synthesis, ASR, or an independent legal review.
"""
import argparse
from collections import Counter
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import unicodedata

BASE = Path(__file__).resolve().parent
ROOT = BASE.parent.parent
ROLES = {'title', 'figure_notice', 'prompt', 'condition', 'figure_overview', 'choice',
         'ask', 'reveal', 'reason', 'summary', 'recap', 'opening_note', 'cta'}
TRANSFORMS = {'format', 'label', 'number_unit', 'formula', 'figure', 'oral_reference', 'oral_syntax'}
TITLE_BANNED = re.compile(
    r'区別|比較|読む|読み方|読み解|考える|考え方|選ぶ|選べ|選択せよ|当てはま|'
    r'正しい|正しく|誤って|誤り|不適切|最も適切|適切な|正解|答え|解答|'
    r'できる|できない|必要|不要|義務|禁止|一つ|ひとつ|全て|すべて|該当しない|'
    r'確認する|判断する|整理する|検討する|見極める|を押さえる')
RAW_SYMBOLS = re.compile(r'[A-Za-zＡ-Ｚａ-ｚΩω⇒→←↔≦≧≤≥①-⑳㉑-㉟㊱-㊿⑴-⒇ⅰ-ⅻⅠ-Ⅻ○×=<>/\\_%％～〜：｢｣「」（）\[\]{}]')
PROTECTED = ['最も適切', 'できる', 'できない', 'できません', 'しなければならない',
             'してはならない', 'しなくてもよい', '以上', '超える', '未満', '以下',
             '原則', '例外', '除く', 'ただし', '必ず', 'のみ', '限り', '少なくとも',
             '誤っている', '適当でない', '該当しない', '含まれない']


def git_show(ref, path, git_dir=None):
    cmd = ['git'] + ([f'--git-dir={git_dir}'] if git_dir else [])
    return subprocess.run(cmd + ['show', f'{ref}:{path}'], cwd=ROOT,
                          capture_output=True, check=True).stdout


def present(value):
    return value is not None and (not isinstance(value, (str, list, dict)) or bool(value))


def numbers(s):
    s = unicodedata.normalize('NFKC', s)
    return Counter(re.findall(r'\d+', s))


def run(git_dir=None):
    manifest = json.loads((BASE / 'manifest.json').read_text())
    source_ref = manifest['source_revision']
    try:
        raw = git_show(source_ref, manifest['source_path'], git_dir)
    except subprocess.CalledProcessError:
        # A read-only workspace may have an older origin/main with an identical blob.
        source_ref = 'origin/main'
        raw = git_show(source_ref, manifest['source_path'], git_dir)
    if hashlib.sha256(raw).hexdigest() != manifest['source_sha256']:
        raise ValueError('Question source blob differs from the pinned origin/main snapshot')
    text = raw.decode()
    questions = json.loads(text[text.index('[\n'):text.rindex(']') + 1])
    sources = {q['id']: q for q in questions}
    results = []
    global_errors = []
    ids = manifest['questionIds']
    files = sorted(p.stem for p in (BASE / 'reading').glob('*.json'))
    if files != sorted(ids) or len(set(ids)) != len(ids):
        global_errors.append('question IDs: missing, extra, or duplicate')
    if ids != manifest['unit_question_ids_snapshot']:
        global_errors.append('unit question order differs from fetched brief')
    if manifest['channel'] != '@kakomon-ai-biz':
        global_errors.append('channel mismatch')
    for pos, qid in enumerate(ids):
        errors, warnings = [], []
        checks = {}
        def check(name, passed, detail=None):
            checks[name] = bool(passed)
            if not passed:
                errors.append(name + (': ' + str(detail) if detail else ''))
        try:
            d = json.loads((BASE / 'reading' / f'{qid}.json').read_text())
            q = sources[qid]
            check('required_fields', all(present(d.get(k)) for k in
                  ['question_id', 'source_revision', 'source', 'original', 'ask', 'segments', 'explanations']))
            check('source_identity', d['question_id'] == qid and d['source_revision'] == manifest['source_revision'])
            check('source_urls_and_law_date',
                  d['source']['paper_url'] == q['sourcePdfUrl'] and
                  d['source']['answer_url'] == q['sourceAnswerUrl'] and
                  d['source']['law_reference_date'] == '2026-05-01' and
                  present(d['source'].get('law_reference_date_source')))
            original = d['original']
            check('original_matches_origin_main', original['prompt'] == q['question'] and
                  original['conditions'] == [] and original['choices'] ==
                  [{'label_official': k, 'text': v} for k, v in q['choices'].items()])
            check('official_answer', original['answer_official_label'] == q['answer'][0])
            segs = d['segments']
            check('segment_required_fields', all(all(present(s.get(k)) for k in
                  ['id', 'role', 'source_ref', 'say', 'transform_codes']) for s in segs))
            check('segment_ids_unique', len({s['id'] for s in segs}) == len(segs))
            check('roles_and_transforms', all(s['role'] in ROLES and
                  set(s['transform_codes']) <= TRANSFORMS for s in segs))
            reads = [s for s in segs if s['role'] in {'prompt', 'condition', 'choice', 'figure_overview'}]
            covered = {s['source_ref'] for s in reads if s['say'].strip()}
            required = {'prompt'} | {f'choices[{k}]' for k in q['choices']}
            check('source_ref_coverage', required <= covered, sorted(required - covered))
            check('source_ref_valid', all(s['source_ref'] in required for s in reads))
            labels = [s['choice_label'] for s in reads if s['role'] == 'choice']
            grouped = [k for j, k in enumerate(labels) if j == 0 or labels[j - 1] != k]
            check('choice_order', grouped == list(q['choices']))

            # Normalize only documented surface readings, then compare the whole content.
            # This catches dropped ordinary words as well as protected words and numbers.
            def normalize_reading(s):
                s = unicodedata.normalize('NFKC', s)
                for letter, reading in [('A','エー'),('B','ビー'),('C','シー'),('D','ディー'),('X','エックス'),('Z','ゼット')]:
                    s = s.replace(letter, reading)
                s = s.replace('空欄', '').replace('下記の', '').replace('~', 'から')
                s = s.replace('第1・第3四半期','第1四半期と第3四半期')
                s = s.replace('50:50','50対50')
                s = re.sub(r'[^一-龯々ぁ-んァ-ヶー0-9]', '', s)
                return s
            for label, src in q['choices'].items():
                said = ''.join(s['say'] for s in reads if s.get('choice_label') == label)
                said = said.removeprefix(label + '。')
                # 'A: value' is spoken as '空欄エーは、value'.
                if 'Ａ：' in src:
                    said = re.sub(r'(空欄(?:エー|ビー|シー|ディー))は、', r'\1', said)
                check('full_choice_content_' + label, normalize_reading(src) == normalize_reading(said))
            if not qid.endswith(('-q24', '-q10-p2', '-q14')):
                said_prompt = ''.join(s['say'] for s in reads if s['source_ref'] == 'prompt')
                check('full_prompt_content', normalize_reading(q['question']) == normalize_reading(said_prompt))

            check('choice_labels_spoken', all(next(s for s in reads if s.get('choice_label') == k)['say'].startswith(k + '。') for k in q['choices']))
            titles = [s['say'] for s in segs if s['role'] == 'title']
            match = re.fullmatch(r'問([1-9][0-9]*)。([^。\n]+)。', titles[0]) if len(titles) == 1 else None
            check('title_format', match is not None and int(match[1]) == q['qNumber'])
            check('title_topic_max_20', match is not None and len(match[2]) <= 20)
            check('title_no_banned_phrases', match is not None and not TITLE_BANNED.search(match[2]))
            check('title_matches_manifest', titles == [manifest['chapters'][pos]['title']])
            ask = d['ask']
            check('ask_required_fields', all(present(ask.get(k)) for k in ['text', 'direction', 'selection']))
            check('ask_max_60', len(ask['text']) <= 60, len(ask['text']))
            check('ask_direction_and_selection', ask['direction'] == 'correct' and ask['selection'] == 'one' and
                  '最も適切' in ask['text'] and ('一つ' in ask['text'] or 'ひとつ' in ask['text']))
            # Statute names in the source prompt must survive the short question.
            laws = set(re.findall(r'(?:会社法|金融商品取引法|著作権法|パリ条約|実用新案法|不正競争防止法|商標法|意匠法|特許法|民法|消費者契約法)', q['question']))
            check('ask_preserves_law_names', all(law in ask['text'] for law in laws))
            check('ask_segment_matches', [s['say'] for s in segs if s['role'] == 'ask'] == [ask['text']])
            bad = [(s['id'], RAW_SYMBOLS.findall(s['say'])) for s in segs if RAW_SYMBOLS.search(s['say'])]
            other_symbols = [(s['id'], c) for s in segs for c in s['say'] if unicodedata.category(c) in {'Sm', 'So'}]
            check('no_raw_symbols_in_say', not bad and not other_symbols, bad + other_symbols)
            # Match numbers and protected phrases by source_ref, ignoring choice-label sentences.
            # The contract is fully translated, and Paris headings/number labels are oralized.
            for ref in sorted(required):
                src = q['question'] if ref == 'prompt' else q['choices'][ref[8:-1]]
                said = ''.join(s['say'] for s in reads if s['source_ref'] == ref)
                if ref == 'prompt' and (qid.endswith('-q24') or qid.endswith('-q10-p2')):
                    warnings.append({'check': 'semantic_translation', 'source_ref': ref,
                                     'note': '全文の日本語訳または条約見出しの読み替え。参照網羅は検査済み。語句・数値の単純一致は適用しない。'})
                    continue
                check('numbers_' + ref, numbers(src) == numbers(said))
                check('protected_words_' + ref, all(src.count(w) == said.count(w) for w in PROTECTED))
            reveal = [s for s in segs if s['role'] == 'reveal']
            answer = q['answer'][0]
            check('reveal_label', len(reveal) == 1 and reveal[0].get('choice_label') == answer and
                  reveal[0]['source_ref'] == f'choices[{answer}]' and reveal[0]['say'].startswith(f'正解は{answer}。'))
            es = d['explanations']
            by_id = {s['id']: s for s in segs}
            check('explanation_choice_coverage', [e['choice_label'] for e in es] == list(q['choices']))
            check('explanation_verdicts', all(e['verdict'] == ('correct' if e['choice_label'] == answer else 'incorrect') for e in es))
            check('explanation_spans_and_coverage', all(
                present(e['judgement_span']) and e['judgement_span'] in q['choices'][e['choice_label']] and
                e['reason_mode'] in {'detailed', 'brief', 'omitted_trivial'} and
                present(e['covered_by']) and all(k in by_id and by_id[k]['role'] == 'reason' for k in e['covered_by']) and
                (e['error_span'] is None if e['choice_label'] == answer else
                 present(e['error_span']) and e['error_span'] in q['choices'][e['choice_label']]) for e in es))
            check('evidence_nonempty', present(d.get('evidence')) and all(present(e.get('claim')) and present(e.get('source')) for e in d['evidence']))
            roles = [s['role'] for s in segs]
            check('reading_sequence', max(j for j, s in enumerate(segs) if s['role'] == 'choice') < roles.index('ask') < roles.index('reveal') < roles.index('reason') < roles.index('summary'))
            check('no_thinking_cue', all(not re.search(r'3秒|３秒|三秒|考える時間|考えてください', s['say']) for s in segs))
            check('opening_and_cta_positions', all(s['role'] != 'opening_note' or pos == 0 for s in segs) and all(s['role'] != 'cta' or pos == len(ids) - 1 for s in segs))
            check('no_screen_dependent_phrasing', all(not re.search(r'この図|ここを見|こちらを見|下の表|赤いところ', s['say']) for s in segs))
            if q.get('hasImage'):
                check('figure_notice_and_overview', any(s['role'] == 'figure_notice' and s['say'] == '次は図の問題です。画面を見られる方は図をご覧ください。' for s in segs) and any(s['role'] == 'figure_overview' for s in segs))
            results.append({'question_id': qid, 'status': 'pass' if not errors else 'fail',
                            'title_topic_length': len(match[2]) if match else None,
                            'ask_length': len(ask['text']), 'checks': checks, 'errors': errors, 'warnings': warnings})
        except (ValueError, KeyError, IndexError, TypeError, OSError) as exc:
            results.append({'question_id': qid, 'status': 'fail', 'errors': [str(exc)], 'warnings': warnings})
    failed = len(global_errors) + sum(len(r['errors']) for r in results)
    result = {'unitId': manifest['unitId'], 'checked_at': datetime.now(timezone.utc).isoformat(),
              'source_revision': manifest['source_revision'], 'source_read_ref': source_ref,
              'source_blob_sha256': hashlib.sha256(raw).hexdigest(),
              'scope': '台本JSONと原文の参照・数値・保護語・ラベルの機械照合。音声・ASR・別モデル査読は対象外。',
              'status': 'pass' if not failed else 'fail', 'question_count': len(ids),
              'passed_question_count': sum(r['status'] == 'pass' for r in results),
              'failure_count': failed, 'warning_count': sum(len(r['warnings']) for r in results),
              'global_errors': global_errors, 'results': results}
    (BASE / 'check.json').write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps({k: result[k] for k in ['status', 'question_count', 'passed_question_count', 'failure_count', 'warning_count']}, ensure_ascii=False))
    for r in results:
        if r['errors']:
            print(r['question_id'], r['errors'])
    return bool(failed)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source-git-dir')
    args = parser.parse_args()
    sys.exit(run(args.source_git_dir))
