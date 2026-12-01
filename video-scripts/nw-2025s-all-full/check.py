#!/usr/bin/env python3
"""台本だけを検査する。実行: python3 video-scripts/nw-2025s-all-full/check.py

問題データとunit定義はmanifestのSHAからgit showで読む（fetchや書換えなし）。
音声、ASR、動画は対象外。参照網羅は意味の同等性を証明するものではない。
"""
import argparse
import datetime
import hashlib
import json
import pathlib
import re
import subprocess
import unicodedata

HERE = pathlib.Path(__file__).resolve().parent
BASELINE = 'b8dec90a0f5a4827b7d5310843a4f2707a8fa932'
REPO = HERE.parents[1]
ROLES = set('title figure_notice prompt condition figure_overview choice ask reveal reason summary recap opening_note cta'.split())
TRANSFORMS = set('format label number_unit formula figure oral_reference oral_syntax'.split())
NOTICE = '次は図の問題です。画面を見られる方は図をご覧ください。'
# IPA公式解答PDFから転記。原文データのanswerとは独立した照合用キー。
OFFICIAL = {
    'am1': dict(enumerate('アイウウイウウウイアイウイイウアイイエイウウイエイウイエウイ', 1)),
    'am2': dict(enumerate('エイエイエイアウエエアアウウウウイウエイイイアエエ', 1)),
}
OFFICIAL_PDF_SHA256 = {
    'am1': 'e1121c3c11c0ffe120ab25e688e39de7d6dcdbfb15aafd95ec6f5bb1e4f61f37',
    'am2': '5c920bfbd8e7ca82e4812f07a2596f6e26b95b53ca215413d0ad94ee990908ff',
}

def git_show(revision, path):
    return subprocess.check_output(['git', 'show', f'{revision}:{path}'], cwd=REPO, text=True)

def load(path):
    return json.loads(path.read_text())

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--unit-dir', type=pathlib.Path, default=HERE)
    args = parser.parse_args()
    folder = args.unit_dir
    manifest = load(folder / 'manifest.json')
    revision = manifest['source_revision']
    questions = {}
    for path in manifest['source_paths']:
        text = git_show(revision, path)
        questions.update({q['id']: q for q in json.loads(text[text.index('[\n'):text.rindex(']') + 1])})
    cloud = json.loads(git_show(manifest['brief_revision'], 'ops/video/cloud-units.json'))
    unit = next(u for u in cloud['@kakomon-ai'] if u['unitId'] == 'nw-2025s-all-full')
    held = {q['question_id']: q for q in manifest['held']}
    released = {entry['question_id']: entry for entry in manifest.get('audit_released', [])}
    for qid, entry in released.items():
        text = git_show(entry['source_revision'], entry['data_path'])
        current = next(q for q in json.loads(text[text.index('[\n'):text.rindex(']') + 1]) if q['id'] == qid)
        questions[qid] = current
    results = []
    global_failures = []
    if manifest['unitId'] != unit['unitId'] or manifest['channel'] != unit['channelHandle']:
        global_failures.append('unitId/channelが定義と不一致')
    if manifest['questionIds'] != unit['questionIds']:
        global_failures.append('questionIdsの数又は順序が定義と不一致')
    if not manifest.get('created_at'):
        global_failures.append('作成日時なし')
    expected = set(unit['questionIds'])
    actual = {p.stem for p in (folder / 'reading').glob('*.json')}
    if actual != expected:
        global_failures.append(f'収録ファイル不一致: missing={sorted(expected-actual)}, extra={sorted(actual-expected)}')
    excluded = {x['questionId'] for x in unit['exclusions']['questions']}
    if actual & excluded:
        global_failures.append('除外指定の問題を収録している')
    for qid in unit['questionIds']:
        failures = []
        warnings = [w['detail'] for w in manifest.get('original_reading_warnings', []) if w['question_id'] == qid]
        def require(ok, message):
            if not ok:
                failures.append(message)
        path = folder / 'reading' / (qid + '.json')
        try:
            data = load(path)
            q = questions[qid]
            for name in ['question_id', 'source_revision', 'source', 'original', 'ask', 'segments', 'explanations']:
                require(bool(data.get(name)), '必須項目が空: ' + name)
            require(data['question_id'] == qid, 'question_id不一致')
            require(data['source_revision'] == released.get(qid, {}).get('source_revision', revision), 'source_revision不一致')
            original = data['original']
            require(original['prompt'] == q['question'], 'original.promptが正本と不一致')
            require(isinstance(original.get('conditions'), list), 'conditionsは配列が必要')
            require(original['choices'] == [{'label_official': k, 'text': v} for k, v in q['choices'].items()], '選択肢の原文・ラベル・順が正本と不一致')
            require(original['answer_official_label'] == q['answer'], '正答ラベルがdata/questionsと不一致')
            require(data['source'].get('paper_url') == q['sourcePdfUrl'], '問題URLが正本と不一致')
            require(data['source'].get('answer_url') == unit['answerUrlsFromData'][0 if q['session'] == 'am1' else 1], '正答URLがunit定義と不一致')
            require(bool(data['ask']['text']) and data['ask']['text'] in q['question'], '問いが原文の抜粋ではない')
            require(data['ask']['direction'] in ['correct', 'incorrect', 'other'], 'ask.direction不正')
            require(data['ask']['selection'] in ['one', 'all', 'count'], 'ask.selection不正')
            segments = data['segments']
            ids = [s['id'] for s in segments]
            require(len(ids) == len(set(ids)), 'segment ID重複')
            figures = {f['id']: f for f in data.get('figures', [])}
            valid_refs = {'prompt'} | {'choices[' + k + ']' for k in q['choices']} | set(figures) | {'conditions[' + str(i) + ']' for i in range(len(original['conditions']))}
            for seg in segments:
                for name in ['id', 'role', 'source_ref', 'say', 'transform_codes']:
                    require(bool(seg.get(name)), seg.get('id', '?') + 'の必須項目が空: ' + name)
                require('choice_label' in seg, seg['id'] + ': choice_label項目なし')
                require(seg['role'] in ROLES, '不明なrole: ' + seg['role'])
                require(set(seg['transform_codes']) <= TRANSFORMS, seg['id'] + ': 不明な読み替えコード')
                require(seg['source_ref'] in valid_refs, seg['id'] + ': 存在しないsource_ref')
                raw = sorted({c for c in seg['say'] if unicodedata.category(c) in ['Sm', 'So', 'No'] or c in '⇒≦≧①Ωµα₀₁⁻<>/|=+[]{}%~_' or c.isascii() and c.isalpha()})
                require(not raw, seg['id'] + ': 未変換記号 ' + ''.join(raw))
                if seg['role'] != 'figure_notice':
                    require(not re.search(r'この図|下の図|この表|下の表|ここを見|こちらを|ご覧ください', seg['say']), seg['id'] + ': 画面を指す表現')
                require(not re.search(r'3秒|三秒|考える時間です|考えてみましょう', seg['say']), seg['id'] + ': kit側の考える間を台本で指定')
            require(any(s['role'] == 'prompt' and s['source_ref'] == 'prompt' and s['say'].strip() for s in segments), '本文を読むsegmentなし')
            for i in range(len(original['conditions'])):
                require(any(s['source_ref'] == f'conditions[{i}]' and s['role'] in ['prompt', 'condition'] for s in segments), f'conditions[{i}]読み落とし')
            # Same-source checks for protected words and numeric values supplement reference coverage.
            protected = ['できない', 'できる', 'しなければならない', 'してはならない', 'しなくてもよい', '誤っている', '不適切', '適当でない', '妥当でない', '該当しない', '含まれない', '以上', '超える', '未満', '以下', '以前', '以後', 'のみ', '限り', '必ず', '原則', '例外', '除く', 'ただし', '全て', 'いずれか', '少なくとも', '最も', '常に']
            for ref, source_text in [('prompt', q['question'])] + [('choices[' + lab + ']', text) for lab, text in q['choices'].items()]:
                spoken = ''.join(seg['say'] for seg in segments if seg['role'] in ['prompt', 'condition', 'choice', 'figure_overview'] and (seg['source_ref'] == ref or ref == 'prompt' and seg['source_ref'] in figures))
                for word in protected:
                    if word in source_text:
                        require(word in spoken, ref + ': 保護語の欠落 ' + word)
                normalized = re.sub(r'(?<=\d),(?=\d{3}(?:\D|$))', '', source_text)
                source_numbers = set(re.findall(r'(?<![A-Za-z\d.])\d+(?:\.\d+)?(?![A-Za-z\d.])', normalized))
                spoken_numbers = set(re.findall(r'\d+(?:\.\d+)?', spoken))
                # Fraction order and repeated identical numbers need semantic review, not counting.
                missing_numbers = source_numbers - spoken_numbers
                require(not missing_numbers, ref + ': 数値候補の欠落 ' + ','.join(sorted(missing_numbers)))
            spoken_choices = [s for s in segments if s['role'] == 'choice']
            require([s['choice_label'] for s in spoken_choices] == list(q['choices']), '発話の全肢ラベル・順が不一致')
            require(len(set(s['say'] for s in spoken_choices)) == len(q['choices']), '選択肢の発話が同一')
            for seg in spoken_choices:
                require(seg['source_ref'] == 'choices[' + seg['choice_label'] + ']', '選択肢のsource_ref不一致')
                require(seg['say'].startswith(seg['choice_label'] + '。') and len(seg['say']) > 2, '選択肢ラベル又は本文の発話なし')
            reveals = [s for s in segments if s['role'] == 'reveal']
            require(len(reveals) == 1 and reveals[0]['choice_label'] == q['answer'], 'revealラベルが正本と不一致')
            roles = [s['role'] for s in segments]
            for role in ['title', 'prompt', 'choice', 'ask', 'reveal', 'reason', 'summary']:
                require(role in roles, '必須のroleなし: ' + role)
            if roles.index('ask') <= max(i for i, r in enumerate(roles) if r == 'choice') or roles.index('reveal') <= roles.index('ask'):
                warnings.append('K-6: 全肢→問い→正解の順が不正')
            if 'opening_note' in roles and qid != unit['questionIds'][0] or 'cta' in roles and qid != unit['questionIds'][-1]:
                warnings.append('opening_note又はctaの配置が不正')
            for fid, fig in figures.items():
                require(fig['kind'] in ['diagram', 'table', 'formula'] and fig['audio_mode'] in ['full', 'overview'], fid + ': 図の分類不正')
                if fig['kind'] != 'diagram':
                    require(fig['audio_mode'] == 'full', fid + ': 表又は式がoverview')
                    require(any(s['source_ref'] == fid and s['role'] in ['prompt', 'condition'] for s in segments), fid + ': 表又は式を読むsegmentなし')
                else:
                    require(any(s['role'] == 'figure_notice' and s['say'] == NOTICE for s in segments), fid + ': 指定の図案内なし')
                    require(any(s['source_ref'] == fid and s['role'] == 'figure_overview' and s['say'] for s in segments), fid + ': 図の要点説明なし')
            if q.get('hasImage'):
                require(bool(figures), '図のメタデータなし')
            explanations = data['explanations']
            require([e['choice_label'] for e in explanations] == list(q['choices']), '内部の全肢判定が不完全')
            for exp in explanations:
                lab = exp['choice_label']
                require(exp['verdict'] == ('correct' if lab == q['answer'] else 'incorrect'), lab + ': verdictが正本と不一致')
                require(bool(exp['judgement_span']) and exp['judgement_span'] in q['choices'][lab], lab + ': 判定箇所が原文にない')
                require('error_span' in exp and (exp['error_span'] is None if lab == q['answer'] else bool(exp['error_span']) and exp['error_span'] in q['choices'][lab]), lab + ': error_span不正')
                require(exp['reason_mode'] in ['detailed', 'brief', 'omitted_trivial'], lab + ': reason_mode不正')
                require(bool(exp['covered_by']) and all(any(s['id'] == target and s['role'] == 'reason' for s in segments) for target in exp['covered_by']), lab + ': 解説との対応が不正')
            official = OFFICIAL[q['session']][q['qNumber']]
            if qid in held:
                require(q['answer'] == held[qid]['data_label'] and official == held[qid]['official_label']
                        and q['answer'] != official and bool(held[qid]['reason']), '保留理由又は正答ラベルが不一致')
            else:
                require(q['answer'] == official, 'K-5 問題データとIPA公式正答のラベルが不一致')

            if q['answer'] == official:
                require(reveals[0]['say'].startswith('正解は' + official + '。'), '正解ラベルの発話不一致')

            prior = json.loads(git_show(BASELINE, path.resolve().relative_to(REPO).as_posix()))
            editable_roles = {'reveal', 'reason', 'summary'}
            def protected(doc):
                return {key: (
                    [dict(seg, say=None) if seg['role'] in editable_roles else seg for seg in value]
                    if key == 'segments' else value
                ) for key, value in doc.items()
                    if key not in {'explanations', 'visuals', 'imageUrls', 'original_pages'}}
            if qid in released:
                prior['source_revision'] = data['source_revision']
                prior['original']['answer_official_label'] = q['answer']
                prior.pop('answer_discrepancy', None)
                for segment in prior['segments']:
                    if segment['role'] == 'reveal':
                        segment.update(choice_label=q['answer'], source_ref=f"choices[{q['answer']}]")
            if qid in held:
                require(data == prior, '保留問の台本が変更された')
            else:
                require(protected(data) == protected(prior), '正答発表前の読み上げか元データが変更された')
                require(all(a['say'] != b['say'] for a,b in zip(segments, prior['segments'])
                            if a['role'] in editable_roles), '未改稿の正解発表・解説がある')
            if len(data['ask']['text']) > 60:
                warnings.append('問い直しが60字を超えるため、元の発話を保持。')
            images = q.get('imageUrls') or []
            require(data.get('imageUrls', []) == images and
                    all((REPO / 'public' / url.lstrip('/')).is_file() for url in images),
                    '現存の原図と画像参照が不一致')
            if q['session'] == 'am1' and q['qNumber'] == 15:
                require(any(f['kind'] == 'figure' and (folder / f['path']).is_file()
                            for f in data.get('original_pages', [])), '公式の図が欠落')
            eligible = {seg['id'] for seg in segments if seg['role'] in {'reason', 'summary', 'recap'}}
            used = set()
            visuals = data.get('visuals', [])
            for v in visuals:
                targets = v['after_segment'] if isinstance(v['after_segment'], list) else [v['after_segment']]
                require(bool(targets) and set(targets) <= eligible and not used.intersection(targets), '解説スライドの参照先不正')
                used.update(targets)
                rows = v['rows']
                require(1 <= len(rows) <= 4 and all(len(row) >= 2 and all(row) for row in rows), '解説スライドの行の構成不正')
            pins = {'am1': {1, 3, 4, 5, 6, 7, 18, 20, 29}, 'am2': {2, 3}}
            if qid not in held and q['qNumber'] in pins[q['session']]:
                require(any(v.get('pinned_numbers') for v in visuals), '計算に使用する値の固定表示なし')
            results.append({'question_id': qid, 'status': 'FAIL' if failures else 'HELD' if qid in held else 'PASS', 'checks': {'required_fields': True, 'source_refs_prompt_and_all_choices': True, 'no_raw_symbols_in_say': True, 'data_answer_label_match': original['answer_official_label'] == q['answer'], 'official_answer_label_match': q['answer'] == official}, 'failures': failures, 'warnings': warnings, 'sha256': hashlib.sha256(path.read_bytes()).hexdigest()})
        except (OSError, ValueError, KeyError, TypeError, IndexError) as err:
            results.append({'question_id': qid, 'status': 'FAIL', 'failures': failures + [type(err).__name__ + ': ' + str(err)], 'warnings': warnings})
    # Check flags report their actual categories, including failures in malformed inputs.
    for result in results:
        if result.get('checks'):
            failures = result['failures']
            result['checks']['required_fields'] = not any('必須' in e or '項目なし' in e for e in failures)
            result['checks']['source_refs_prompt_and_all_choices'] = not any('source_ref' in e or '本文を読む' in e or '全肢' in e or '選択肢' in e and '発話' in e for e in failures)
            result['checks']['no_raw_symbols_in_say'] = not any('未変換記号' in e for e in failures)
    passed = sum(r['status'] == 'PASS' for r in results)
    failed = sum(r['status'] == 'FAIL' for r in results)
    held_count = sum(r['status'] == 'HELD' for r in results)
    report = {'revision_baseline': BASELINE, 'held': manifest['held'], 'unitId': unit['unitId'], 'checked_at': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'source_revision': revision, 'brief_revision': manifest['brief_revision'], 'status': 'FAIL' if failed or global_failures else 'PASS_WITH_HELD' if held_count else 'PASS', 'scope': '台本JSONの機械検査。参照の網羅は内容の意味的一致を保証しない。音声合成・かなquery・ASR・動画・別モデル査読は未実施。', 'summary': {'expected_questions': len(expected), 'checked_questions': len(results), 'passed_questions': passed, 'failed_questions': failed, 'held_questions': held_count, 'global_failures': len(global_failures), 'warnings': sum(len(r['warnings']) for r in results)}, 'global_failures': global_failures, 'official_answer_verification': {'source': unit['answerUrlsFromData'], 'pdf_sha256': OFFICIAL_PDF_SHA256}, 'reading_notes': manifest.get('reading_notes', []), 'results': results}
    (folder / 'check.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps({'status': report['status'], **report['summary']}, ensure_ascii=False))
    return 1 if failed or global_failures else 0

if __name__ == '__main__':
    raise SystemExit(main())
