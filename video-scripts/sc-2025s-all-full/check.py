#!/usr/bin/env python3
"""このunitだけの台本検査。実行: python video-scripts/sc-2025s-all-full/check.py

標準ライブラリのみ。manifestのSHAからgit showで正本を読み、check.jsonを再生成。
0=機械項目合格（K-5据置あり得る）、1=機械項目不合格。音声・映像検査は対象外。
source_refの網羅は参照の検査であり、意味の読み落としがないことの証明ではない。
"""
import collections
import datetime
import hashlib
import json
import pathlib
import re
import subprocess
import sys
import unicodedata

UNIT_DIR = pathlib.Path(__file__).resolve().parent
ROOT = UNIT_DIR.parent.parent
UNIT_ID = 'sc-2025s-all-full'
REVISION_BASELINE = 'b8dec90a0f5a4827b7d5310843a4f2707a8fa932'
NOTICE = '次は図の問題です。画面を見られる方は図をご覧ください。'
BASE = 'https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07h_'
# IPA公式解答PDFを取得・照合した値。取得したPDFのSHA256はmanifestにも保存。
OFFICIAL = {
    'am1': 'アイウウイウウウイアイウイイウアイイエイウウイエイウイエウイ',
    'am2': 'ウアウエアイエウウエウウウアアイイアエイウエイウエ',
}
ROLES = set('title figure_notice prompt condition figure_overview choice ask reveal reason summary recap opening_note cta'.split())
TRANSFORMS = set('format label number_unit formula figure oral_reference oral_syntax'.split())
POLARITY = re.compile(r'誤っている|不適切|適切|適当でない|妥当でない|該当しない|含まれない|正しい')
PROTECTED = re.compile(r'することができる|しなければならない|してはならない|しなくてもよい|できない|できる|誤っている|不適切|適切|適当でない|妥当でない|該当しない|含まれない|正しい|以上|超える|未満|以下|以前|以後|少なくとも|原則|例外|ただし|除く|全て|いずれか|必ず|のみ|限り')
BANNED_TITLE = re.compile(r'区別|比較|読む|考える|説明する|判断する|検討する|確認する|調べる|計算する|求める|整理する|解く|選ぶ|選べ|答えよ|解答|正解|不正解|正しい|誤っている|適切|不適切|当てはま|あてはま|どれか|どれですか|適切なもの|不適切なもの|誤っているもの|正しいもの|一つ選|ひとつ選')
RAW = re.compile(r'[A-Za-z%/\\_=<>\[\]{}|~+*^@&#;]|[\u0370-\u03ff\u2080-\u209f]')
SCREEN_ONLY = re.compile(r'ここを見て|この赤い|図を見れば分か|画面を見ないと|図のとおりです')


def git_show(rev, path):
    return subprocess.check_output(['git', 'show', f'{rev}:{path}'], cwd=ROOT, text=True)


def data_array(rev, path):
    raw = git_show(rev, path)
    if path.endswith('.ts'):
        raw = raw[raw.index('[\n'):raw.rindex(']') + 1]
    return json.loads(raw)


def nonempty(value):
    return value is not None and (not isinstance(value, (str, list, dict)) or bool(value))


def hash_file(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def check_question(d, q, manifest):
    errors, warnings, checks = [], [], {}

    def require(name, ok, detail=None):
        checks[name] = {'status': 'PASS' if ok else 'FAIL'}
        if detail is not None:
            checks[name]['detail'] = detail
        if not ok:
            errors.append(name)

    qid = q['id']
    descriptive = '-pm-' in qid
    original = d.get('original', {})
    segments = d.get('segments', [])
    ask = d.get('ask', {})
    source = d.get('source', {})
    required = ['question_id', 'source_revision', 'title', 'source', 'original', 'ask', 'segments', 'explanations']
    empty = [k for k in required if not nonempty(d.get(k))]
    empty += ['source.' + k for k in ['paper_url', 'answer_url'] if not nonempty(source.get(k))]
    empty += ['original.' + k for k in ['prompt', 'answer_official_label'] if not nonempty(original.get(k))]
    empty += ['original.' + k for k in ['conditions', 'choices'] if not isinstance(original.get(k), list)]
    if not descriptive and not original.get('choices'):
        empty.append('original.choices')
    empty += ['ask.' + k for k in ['text', 'direction', 'selection'] if not nonempty(ask.get(k))]
    if ask.get('direction') not in ('correct', 'incorrect', 'other') or ask.get('selection') not in ('one', 'all', 'count'):
        empty.append('ask.enums')
    for s in segments:
        empty += [str(s.get('id')) + '.' + k for k in ['id', 'role', 'source_ref', 'say', 'transform_codes'] if not nonempty(s.get(k))]
        if 'choice_label' not in s:
            empty.append(str(s.get('id')) + '.choice_label')
        if s.get('role') not in ROLES or not set(s.get('transform_codes', [])) <= TRANSFORMS:
            empty.append(str(s.get('id')) + '.enum')
    for e in d.get('explanations', []):
        empty += ['explanations.' + str(e.get('choice_label')) + '.' + k for k in ['choice_label', 'verdict', 'judgement_span', 'reason_mode', 'covered_by'] if not nonempty(e.get(k))]
        if 'error_span' not in e or e.get('reason_mode') not in ('detailed', 'brief', 'omitted_trivial'):
            empty.append('explanations.schema')
    require('required_fields', not empty, empty)
    require('question_identity', d.get('question_id') == qid and d.get('source_revision') == manifest['source_revision'])
    expected_choices = [{'label_official': k, 'text': v} for k, v in q.get('choices', {}).items()]
    require('canonical_original', original.get('prompt') == q['question'] and original.get('choices') == expected_choices,
            'prompt・全選択肢を正本と完全一致で照合。午後のconditionsは参照画像からの意味単位の読み起こし。')
    require('canonical_source', source.get('paper_url') == q.get('sourcePdfUrl'))
    require('answer_matches_data', original.get('answer_official_label') == q['answer'])
    # Only narration before the answer counts toward coverage; title/ask cannot cover missing body.
    body = [s for s in segments if s.get('role') in ('prompt', 'condition', 'choice', 'figure_overview')]
    refs = {s.get('source_ref') for s in body}
    expected_refs = {'prompt'} | {f'choices[{x["label_official"]}]' for x in expected_choices} | {f'conditions[{i}]' for i in range(len(original.get('conditions', [])))}
    require('source_ref_coverage', expected_refs <= refs, {'required': len(expected_refs), 'missing': sorted(expected_refs - refs)})
    valid_refs = expected_refs | {f['id'] for f in d.get('figures', [])}
    invalid = [s.get('id') for s in segments if s.get('source_ref') not in valid_refs]
    require('source_ref_valid', not invalid, invalid)
    ids = [s.get('id') for s in segments]
    require('segment_ids_unique', len(ids) == len(set(ids)))
    dangling = [ref for e in d.get('explanations', []) for ref in e.get('covered_by', []) if ref not in ids]
    require('explanation_links', not dangling, dangling)
    raw = []
    for s in segments:
        bad = sorted({c for c in s.get('say', '') if RAW.fullmatch(c) or unicodedata.category(c) in ('Sm', 'So', 'No')})
        if bad:
            raw.append({'segment': s.get('id'), 'characters': ''.join(bad)})
    require('raw_symbols_converted', not raw, raw)
    title = d.get('title', '')
    m = re.fullmatch(r'問(\d+)。([^。]+)。', title)
    topic = m[2] if m else ''
    require('title_format', bool(m) and int(m[1]) == int(qid.rsplit('q', 1)[-1]))
    require('title_topic_length', bool(topic) and len(topic) <= 20, len(topic))
    banned = BANNED_TITLE.findall(topic)
    # This catches exact answer text in a title. Semantic hints and noun-phrase quality need a separate reading review.
    answer_text = q.get('choices', {}).get(q['answer'], '')
    if answer_text and len(answer_text) <= 20 and re.sub(r'\W', '', answer_text) in re.sub(r'\W', '', topic):
        banned.append('正答の本文を含む')
    require('title_prohibited_terms', not banned, banned)
    title_segs = [s for s in segments if s.get('role') == 'title']
    require('title_narration', len(title_segs) == 1 and title_segs[0].get('say') == title)
    ask_segs = [s for s in segments if s.get('role') == 'ask']
    ask_say = ask_segs[0].get('say', '') if len(ask_segs) == 1 else ''
    require('ask_length', bool(ask.get('text')) and len(ask['text']) <= 60 and bool(ask_say) and len(ask_say) <= 60,
            {'text': len(ask.get('text', '')), 'say': len(ask_say)})
    # In this unit all morning request polarity terms are in prompt; PM's full subquestions are in conditions.
    polarity = sorted(set(POLARITY.findall(q['question'])))
    require('ask_polarity_preserved', all(t in ask.get('text', '') and t in ask_say for t in polarity), polarity)
    law_names = sorted({x for x in re.findall(r'[一-龥]{2,}法(?:及び関連法令)?', q['question']) if not x.endswith(('方法', '手法', '技法', '算法', '文法', '語法'))})
    require('ask_law_names_preserved', all(t in ask.get('text', '') and t in ask_say for t in law_names), law_names)
    choice_segs = [s for s in segments if s.get('role') == 'choice']
    require('choice_order', [s.get('choice_label') for s in choice_segs] == [c['label_official'] for c in expected_choices])
    # Polarity/obligation/boundary terms in original body and each choice must survive the corresponding narration.
    dropped = []
    for ref, text in [('prompt', q['question'])] + [(f'choices[{c["label_official"]}]', c['text']) for c in expected_choices]:
        spoken = ''.join(s.get('say', '') for s in body if s.get('source_ref') == ref)
        # The PM prompt's literal "原本..." is expanded into the actual body, not an omitted condition.
        for word in set(PROTECTED.findall(text)):
            if word not in spoken:
                dropped.append({'source_ref': ref, 'word': word})
    require('protected_words_in_reading', not dropped, dropped)
    sequence_roles = [s.get('role') for s in segments]
    ask_pos = sequence_roles.index('ask') if 'ask' in sequence_roles else -1
    reveal_pos = sequence_roles.index('reveal') if 'reveal' in sequence_roles else -1
    last_body = max((i for i, s in enumerate(segments) if s.get('role') in ('prompt', 'condition', 'choice', 'figure_overview')), default=-1)
    require('reading_order', 0 <= last_body < ask_pos < reveal_pos and 'reason' in sequence_roles and 'summary' in sequence_roles)
    require('no_spoken_thinking_cue', not any(re.search(r'3秒|三秒|考える時間です|お考えください|シンキングタイム', s.get('say', '')) for s in segments))
    screen = [s.get('id') for s in segments if SCREEN_ONLY.search(s.get('say', ''))]
    require('no_screen_only_phrase', not screen, screen)
    diagrams = [f for f in d.get('figures', []) if f.get('kind') == 'diagram']
    figure_ok = True
    if diagrams:
        notice = [s for s in segments if s.get('role') == 'figure_notice']
        figure_ok = len(notice) == 1 and notice[0].get('say') == NOTICE and sequence_roles.index('figure_notice') == sequence_roles.index('title') + 1
        figure_ok &= all(any(s.get('role') == 'figure_overview' and s.get('source_ref') == f['id'] and s.get('say') for s in segments) for f in diagrams)
    figure_ok &= all(f.get('audio_mode') == ('overview' if f.get('kind') == 'diagram' else 'full') for f in d.get('figures', []))
    require('figure_handling', bool(figure_ok))
    for f in diagrams:
        count = sum(len(s.get('say', '')) for s in segments if s.get('role') == 'figure_overview' and s.get('source_ref') == f['id'])
        # Text-only warning heuristic, not a measured audio duration.
        if count > 250:
            warnings.append({'code': 'FIGURE_LENGTH_ESTIMATE', 'figure': f['id'], 'characters': count, 'note': f.get('gist_note', '')})
    reveals = [s for s in segments if s.get('role') == 'reveal']
    if not descriptive:
        require('reveal_label_matches_data', len(reveals) == 1 and reveals[0].get('choice_label') == q['answer'])
        require('explanations_all_choices', [e.get('choice_label') for e in d.get('explanations', [])] == list(q.get('choices', {})))
        actual = OFFICIAL[qid.split('-')[2]][int(qid.rsplit('q', 1)[-1]) - 1]
        discrepancy = q['answer'] != actual
        hold = d.get('answer_discrepancy', {})
        require('K5_hold_record', not discrepancy or (hold.get('data_label') == q['answer'] and hold.get('official_label') == actual and hold.get('status') == 'held' and bool(hold.get('policy'))))
        checks['K5_official_answer'] = {'status': 'HELD' if discrepancy else 'PASS', 'data_label': q['answer'], 'official_label': actual, 'source': d['source']['answer_url']}
    else:
        require('descriptive_answer_items', bool(d.get('answer_items')) and len(reveals) == len(d.get('answer_items', [])) and bool(d.get('descriptive_extension')))
        checks['K5_official_answer'] = {'status': 'PASS', 'note': '正本answerは公式解答例の全文を保持。設問別発話は公式解答例と作成時に照合。ラベル1個の照合は適用しない。', 'source': d['source']['answer_url']}
        warnings.append({'code': 'DESCRIPTIVE_SCHEMA_EXTENSION', 'note': '最上位choicesは空。設問内の解答群はconditionsで全て読み、正本answer全文と設問別answer_itemsを保持する。'})
    revised_roles = {'reveal', 'reason', 'summary'}
    def protected(doc):
        return {key: ([dict(seg, say=None) if seg['role'] in revised_roles else seg for seg in value]
                      if key == 'segments' else value)
                for key, value in doc.items() if key not in {'explanations', 'visuals', 'imageUrls', 'original_pages'}}

    prior = json.loads(git_show(REVISION_BASELINE, f'video-scripts/{UNIT_ID}/reading/{qid}.json'))
    require('protected_reading', protected(d) == protected(prior))
    held = next((entry for entry in manifest['held'] if entry['question_id'] == qid), None)
    if held and held['code'] != 'PARTIAL':
        require('held_document_preserved', d == prior)
    else:
        unchanged = [a['id'] for a, b in zip(segments, prior['segments'])
                     if a['role'] in revised_roles and a['say'] == b['say']]
        require('post_answer_revised', not unchanged, unchanged)
        images = q.get('imageUrls') or []
        require('original_figures_available', d.get('imageUrls', []) == images and
                all((ROOT / 'public' / url.lstrip('/')).is_file() for url in images))
        if qid == 'sc-2025h-am1-q15':
            require('original_ipa_am1_figure', any(f['kind'] == 'figure' and (UNIT_DIR / f['path']).is_file()
                                                  for f in d.get('original_pages', [])))
        if not descriptive:
            answer = OFFICIAL[qid.split('-')[2]][int(qid.rsplit('q', 1)[-1]) - 1]
            require('reveal_say_matches_official', len(reveals) == 1 and reveals[0]['say'].startswith('正解は' + answer + '。'))
            choices = q['choices']
            require('explanations_verdicts_and_quotes',
                    all(e['verdict'] == ('correct' if e['choice_label'] == answer else 'incorrect') and
                        e['judgement_span'] in choices[e['choice_label']] and
                        (e['error_span'] is None if e['choice_label'] == answer else bool(e['error_span']) and e['error_span'] in choices[e['choice_label']])
                        for e in d['explanations']))

    visuals = d.get('visuals', [])
    available = {seg['id'] for seg in segments if seg['role'] in {'reason', 'summary', 'recap'}}
    used = set()
    visual_errors = []
    for i, slide in enumerate(visuals):
        targets = slide['after_segment']
        targets = set(targets if isinstance(targets, list) else [targets])
        if not (targets and targets <= available and used.isdisjoint(targets) and
                1 <= len(slide['rows']) <= 4 and all(len(row) >= 2 and all(row) for row in slide['rows'])):
            visual_errors.append(i)
        used.update(targets)
    require('visuals_structure', not visual_errors, visual_errors)
    pins = {'am1': {1, 3, 4, 5, 6, 7, 18, 20, 29}, 'am2': {24}}
    if int(qid.rsplit('q', 1)[-1]) in pins.get(qid.split('-')[2], set()) or qid == 'sc-2025h-pm-q2':
        require('calculation_pins', any(slide.get('pinned_numbers') for slide in visuals))
    return {'question_id': qid, 'status': 'FAIL' if errors else 'HELD' if held else 'PASS',
            'checks': checks, 'errors': errors, 'warnings': warnings, **({'hold': held} if held else {})}

def main():
    manifest_path = UNIT_DIR / 'manifest.json'
    manifest = json.loads(manifest_path.read_text())
    unit = next(u for u in json.loads(git_show(manifest['brief_revision'], 'ops/video/cloud-units.json'))['@kakomon-ai'] if u['unitId'] == UNIT_ID)
    qs = {q['id']: q for path in manifest['source_paths'] for q in data_array(manifest['source_revision'], path)}
    ids = unit['questionIds']
    global_errors = []
    if manifest.get('unitId') != UNIT_ID or manifest.get('channel') != '@kakomon-ai' or manifest.get('questionIds') != ids:
        global_errors.append('manifest_identity_or_order')
    if not all(nonempty(manifest.get(k)) for k in ['created_at', 'source_revision', 'brief_revision']):
        global_errors.append('manifest_required_fields')
    files = {p.stem for p in (UNIT_DIR / 'reading').glob('*.json')}
    if files != set(ids):
        global_errors.append('question_file_set')
    # Exclusions may be strings or records; this unit currently has none.
    excluded = {e if isinstance(e, str) else e.get('questionId', e.get('question_id')) for e in unit.get('exclusions', [])}
    if set(ids) & excluded:
        global_errors.append('excluded_question_present')
    results = []
    for qid in ids:
        try:
            d = json.loads((UNIT_DIR / 'reading' / f'{qid}.json').read_text())
            results.append(check_question(d, qs[qid], manifest))
        except (OSError, ValueError, KeyError, TypeError, IndexError) as e:
            results.append({'question_id': qid, 'status': 'FAIL', 'errors': [type(e).__name__ + ': ' + str(e)]})
    holds = [dict(question_id=r['question_id'], **r['checks']['K5_official_answer']) for r in results if r.get('checks', {}).get('K5_official_answer', {}).get('status') == 'HELD']
    counts = dict(collections.Counter(r['status'] for r in results))
    failed = len(global_errors) + sum(len(r.get('errors', [])) for r in results)
    report = {
        'unitId': UNIT_ID,
        'channel': '@kakomon-ai',
        'checked_at': datetime.datetime.now(datetime.timezone.utc).isoformat(),
        'source_revision': manifest['source_revision'],
        'brief_revision': manifest['brief_revision'],
        'mechanical_status': 'FAIL' if failed else 'PASS',
        'production_status': 'FAIL' if failed else ('HELD' if manifest['held'] else 'PASS'),
        'status': 'FAIL' if failed else ('PASS_WITH_HELD' if manifest['held'] else 'PASS'),
        'held': manifest['held'],
        'revision_baseline': REVISION_BASELINE,
        'question_count': len(results),
        'counts': counts,
        'mechanical_error_count': failed,
        'global_errors': global_errors,
        'K5_holds': holds,
        'exclusions': unit['exclusions'],
        'checker': 'python video-scripts/sc-2025s-all-full/check.py',
        'checked_files_sha256': {str(p.relative_to(UNIT_DIR)): hash_file(p) for p in [manifest_path, pathlib.Path(__file__).resolve()] + sorted((UNIT_DIR / 'reading').glob('*.json'))},
        'limits': [
            '意味として全部読む方針。参照網羅の機械検査だけで、意味の完全性や答えの先出しがないことを保証しない。',
            'titleの形式・長さ・禁止語・正答本文の一致を検査。名詞句かどうかと間接的な答えの手がかりは、作成時に台本を読み返して確認。',
            '午後の解答例発話と参照画像の読み起こしは作成時照合。OCR全文との文字一致をPASSにしてはいない。',
            '音声合成・ASR・無音・3秒の間・BGM・映像の検査は未実施。台本のみが対象。',
            '別モデルによる独立レビューはこのcheckには含めない。',
        ],
        'results': results,
    }
    (UNIT_DIR / 'check.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps({k: report[k] for k in ['unitId', 'status', 'mechanical_error_count', 'counts']}, ensure_ascii=False))
    for r in results:
        if r.get('errors'):
            print(r['question_id'], json.dumps({k: v for k, v in r.get('checks', {}).items() if v.get('status') == 'FAIL'}, ensure_ascii=False), r['errors'])
    return bool(failed)


if __name__ == '__main__':
    sys.exit(main())
