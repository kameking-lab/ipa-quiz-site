#!/usr/bin/env python3
"""Run from any directory; only check.json in this script directory is written.

JSON structure / pinned source / source_ref coverage / notation / labels /
title format / ask length and protected question conditions / grouped numbers /
source-unit readings and metre-versus-letter substitutions are checked.
This is a script check, not a synthesis, ASR, or factual peer review.
"""
import datetime
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
DATA_PATH = 'data/questions/tsushin2/2026-late.json'
SOURCE_RECEIPT = 'data/questions/tsushin2/2026-late-sources.json'
REV37_BASELINE = 'b8dec90a0f5a4827b7d5310843a4f2707a8fa932'
EDITABLE_ROLES = {'reveal', 'reason', 'summary'}
VISUAL_ROLES = {'reason', 'summary', 'recap'}
VISUAL_KINDS = {'steps', 'table', 'compare', 'calc', 'figure_marks', 'term_list', 'timeline'}
CALCULATIONS = {1, 2, 3, 4, 24}
LABELS = {'ア': '1', 'イ': '2', 'ウ': '3', 'エ': '4'}
ROLES = set('title figure_notice prompt condition figure_overview choice ask reveal reason summary recap opening_note cta'.split())
TRANSFORMS = set('format label number_unit formula figure oral_reference oral_syntax'.split())
RAW = re.compile(r'[⇒⇔→←↑↓≤≥≦≧①-⑳⒜-⒵ΩΩα-ωΑ-Ω₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹√¬＝＋×÷<>_\[\]［］/\\]|[A-Za-z]')
TITLE_BANNED = re.compile(r'正解|答え|正しい|誤って|適当|適切|当てはま|選ぶ|選んで|区別|比較|読む|考える|最大値|最小値|逆位相|周波数特性|8倍|10オーム|60パーセント')
PROTECTED = ['正しい', '誤っている', '適当でない', '適当な', 'できない', 'できる', 'しなければならない', 'してはならない', '以上', '超過', '超える', 'こえる', '未満', '以下', '以前', '以後', 'のみ', '原則', '除く', 'ただし', '全て', '少なくとも', '少くとも', '定められているもの', '装置を有しない', '賃金を受けない', '支持せずに']
# Keep thousands separators out of speech without confusing decimal points or
# comma-separated truth-table values with grouped numbers.
GROUPED_NUMBER = re.compile(r'(?<![\d.,，])\d{1,3}(?:[,，]\d{3})+(?:\.\d+)?(?!\d)')
SPLIT_GROUP = re.compile(r'(?<=\d)[,，、]\s*\d{3}(?!\d)')
UNIT_READINGS = {
    'V/m': 'ボルト毎メートル', 'Gbps': 'ギガビット毎秒',
    'MHz': 'メガヘルツ', 'GHz': 'ギガヘルツ',
    'Ω': 'オーム', 'Ω': 'オーム', 'm': 'メートル', 'V': 'ボルト',
    'C': 'クーロン', '％': 'パーセント', '%': 'パーセント',
}
# C is a unit only inside unit brackets; a bare C also labels earthing types.
# Match compound units first so that V/m is not counted again as V and m.
# V字型 describes a curve's shape, not a voltage unit (question 64).
SOURCE_UNIT = re.compile(r'(?<![A-Za-z])(?:V/m|Gbps|MHz|GHz|Ω|Ω|m|V(?!\s*字))(?![A-Za-z])|(?<=[［\[])C(?=[］\]])|[％%]')
SPOKEN_UNIT = re.compile('|'.join(sorted(set(UNIT_READINGS.values()), key=len, reverse=True)))
METRE_AS_LETTER = re.compile(r'\d+(?:\.\d+)?\s*(?:エム|m)(?![ァ-ヿA-Za-z])')
# Context/exception/obligation/time-order requirements for the shortened ask.
ASK_GUARDS = {
    2: ['アール1は2', 'アール2は3', 'アール3は6', 'アール4は3オーム'],
    3: ['抵抗6オーム', '容量性リアクタンス8オーム', '直列回路'],
    24: ['169', '224', '10進数'],
    34: ['低圧電路', '地絡', '0.5秒以内', '装置を有しない', 'シー種接地抵抗値', '定められているもの'],
    45: ['業務上', '療養', '労働することができない', '賃金を受けない', '使用者', '行わなければならない'],
    46: ['選任を必要としない'],
    47: ['建設業', '雇入れたとき', '定められていない'],
    50: ['横断歩道橋上を除く', '車道上', '横断歩道橋上'],
    51: ['原則として', '妨害', '運用しなければならない'],
    56: ['甲種消防設備士', '工事に着手する前', '消防長又は消防署長', '届け出なければならない'],
    61: ['交流100ボルト', '低圧電路', '開路', '停電作業'],
    62: ['トレイ形を除く', '水平部アメートル以下', '垂直部イメートル以下', '支持せずに', '二重天井内'],
    63: ['適当なもののみを全てあげている'],
    64: ['適当なもののみを全てあげている'],
    65: ['正しいものの数'],
}

def git_json(revision, path):
    return json.loads(subprocess.check_output(['git', 'show', f'{revision}:{path}'], cwd=ROOT))

def number_unit_audit(original, segments):
    """Compare full prompt/condition/choice readings, and scan every spoken role.

    Reasons/reveals may summarize their sources, so source occurrence counts are
    enforced only for the full readings. Bad separators and numeric エム are
    rejected in every segment, including reasons, reveals and summaries.
    """
    sources = {'prompt': original['prompt']}
    sources.update({f'conditions[{i}]': text for i, text in enumerate(original['conditions'])})
    sources.update({f'choices[{i}]': c['text'] for i, c in enumerate(original['choices'], 1)})
    grouped = []
    units = []
    for ref, source in sources.items():
        spoken = ''.join(s['say'] for s in segments
                         if s['source_ref'] == ref and s['role'] in ['prompt', 'condition', 'choice'])
        for literal in sorted(set(GROUPED_NUMBER.findall(source))):
            normalized = re.sub('[,，]', '', literal)
            count = len(re.findall(rf'(?<![\d.]){re.escape(normalized)}(?![\d.])', spoken))
            grouped.append(dict(source_ref=ref, literal=literal, reading=normalized,
                                expected_count=source.count(literal), spoken_count=count))
        readings = [UNIT_READINGS[m[0]] for m in SOURCE_UNIT.finditer(source)]
        spoken_readings = SPOKEN_UNIT.findall(spoken)
        for reading in sorted(set(readings)):
            units.append(dict(source_ref=ref, reading=reading,
                              expected_count=readings.count(reading), spoken_count=spoken_readings.count(reading)))
    split = [(s['id'], SPLIT_GROUP.findall(s['say'])) for s in segments if SPLIT_GROUP.search(s['say'])]
    metre = [(s['id'], METRE_AS_LETTER.findall(s['say'])) for s in segments if METRE_AS_LETTER.search(s['say'])]
    return dict(scanned_segment_count=len(segments), source_grouped_numbers=grouped,
                source_units=units, split_numeric_groups=split, metre_as_letter=metre)

def protected_content(script):
    content = {key: value for key, value in script.items()
               if key not in {'segments', 'explanations', 'visuals', 'imageUrls'}}
    content['segments'] = [
        {key: value for key, value in segment.items()
         if key != 'say' or segment['role'] not in EDITABLE_ROLES}
        for segment in script['segments']
    ]
    return content


def visual_checks(script, number):
    allowed_ids = {s['id'] for s in script['segments'] if s['role'] in VISUAL_ROLES}
    slides = script.get('visuals', [])
    anchors = []
    for slide in slides:
        anchor = slide['after_segment']
        ids = [anchor] if isinstance(anchor, str) else anchor
        if not ids or not set(ids) <= allowed_ids:
            return False
        anchors.extend(ids)
        if (slide.get('kind') not in VISUAL_KINDS or not slide.get('title') or not slide.get('caption')
                or not 1 <= len(slide.get('rows', [])) <= 4
                or not all(len(row) == 2 and all(cell.strip() for cell in row) for row in slide['rows'])):
            return False
    has_calc = any(slide['kind'] == 'calc' and slide.get('progressive')
                   and any(re.search('[0-9]', pin) for pin in slide.get('pinned_numbers', []))
                   for slide in slides)
    return bool(slides) and len(anchors) == len(set(anchors)) and (number not in CALCULATIONS or has_calc)


def main():
    manifest = json.loads((HERE / 'manifest.json').read_text())
    revision = manifest['source_revision']
    questions = {q['id']: q for q in git_json(revision, DATA_PATH)}
    receipt = git_json(revision, SOURCE_RECEIPT)
    official = receipt['officialAnswers']
    figures = {figure['number']: figure for figure in receipt['figures']}
    cloud = git_json(manifest['brief_revision'], 'ops/video/cloud-units.json')
    unit = next(u for u in cloud[manifest['channel']] if u['unitId'] == manifest['unitId'])
    expected_ids = unit['questionIds']
    overall_errors = []
    if manifest['questionIds'] != expected_ids:
        overall_errors.append('manifest questionIds differs from cloud unit order')
    if manifest['channel'] != '@kakomon-ai-anzen':
        overall_errors.append('wrong channel')
    actual_ids = {p.stem for p in (HERE / 'reading').glob('*.json')}
    if actual_ids != set(expected_ids):
        overall_errors.append(f'reading file set mismatch: {actual_ids ^ set(expected_ids)}')
    for key in ['unitId', 'channel', 'questionIds', 'created_at', 'source_revision']:
        if not manifest.get(key):
            overall_errors.append(f'empty manifest.{key}')
    results = []
    for qid in expected_ids:
        path = HERE / 'reading' / f'{qid}.json'
        errors = []
        checks = {}
        def check(name, ok, detail=None):
            checks[name] = bool(ok)
            if not ok:
                errors.append({'check': name, 'detail': detail or name})
        try:
            d = json.loads(path.read_text())
            q = questions[qid]
            seg = d['segments']
            original = d['original']
            ask = d['ask']
            n = q['qNumber']
            check('required_nonempty', all(d.get(k) for k in ['question_id', 'source_revision', 'source', 'original', 'ask', 'segments', 'explanations'])
                  and all(d['source'].get(k) for k in ['paper_url', 'answer_url'])
                  and all(original.get(k) for k in ['prompt', 'choices', 'answer_official_label'])
                  and isinstance(original.get('conditions'), list)
                  and all(ask.get(k) for k in ['text', 'direction', 'selection'])
                  and all(all(k in s for k in ['id', 'role', 'source_ref', 'say', 'transform_codes', 'choice_label'])
                          and all(s[k] for k in ['id', 'role', 'source_ref', 'say'])
                          and isinstance(s['transform_codes'], list) for s in seg)
                  and all(all(k in e for k in ['choice_label', 'verdict', 'judgement_span', 'error_span', 'reason_mode', 'covered_by'])
                          and all(e[k] for k in ['choice_label', 'verdict', 'judgement_span', 'reason_mode', 'covered_by']) for e in d['explanations']))
            check('source_revision', d['source_revision'] == revision and bool(re.fullmatch('[0-9a-f]{40}', revision)))
            check('source_original_exact', original['prompt'] == q['question'] and
                  [(c['label_in_data'], c['text']) for c in original['choices']] == list(q['choices'].items()))
            check('source_urls', d['source']['paper_url'] == q['sourcePdfUrl'] and d['source']['answer_url'] == q['sourceAnswerUrl'])
            if n in [33,34,40,41,42,43,44,45,46,47,48,49,50,51,52,56,61,65]:
                check('law_date_field', bool(d['source'].get('law_reference_date')))
            references = {s['source_ref'] for s in seg if s['role'] in ['prompt', 'condition', 'choice'] and s['say'].strip()}
            required_refs = {'prompt'} | {f'choices[{i}]' for i in range(1,5)} | {f'conditions[{i}]' for i in range(len(original['conditions']))}
            check('source_ref_coverage', required_refs <= references, sorted(required_refs - references))
            choice_segments = [s for s in seg if s['role'] == 'choice']
            check('choice_order_and_labels', [s['choice_label'] for s in choice_segments] == ['1','2','3','4'] and
                  all(s['say'].startswith(f'{s["choice_label"]}番。') for s in choice_segments))
            raw = [(s['id'], RAW.findall(s['say'])) for s in seg if RAW.search(s['say'])]
            check('no_raw_symbols', not raw, raw)
            audit = number_unit_audit(original, seg)
            check('no_split_numeric_groups', not audit['split_numeric_groups'], audit['split_numeric_groups'])
            missing_numbers = [x for x in audit['source_grouped_numbers'] if x['spoken_count'] < x['expected_count']]
            check('source_grouped_numbers_preserved', not missing_numbers, missing_numbers)
            missing_units = [x for x in audit['source_units'] if x['spoken_count'] < x['expected_count']]
            check('source_unit_readings_preserved', not missing_units, missing_units)
            check('metre_not_read_as_letter', not audit['metre_as_letter'], audit['metre_as_letter'])
            titles = [s['say'] for s in seg if s['role'] == 'title']
            title_match = re.fullmatch(rf'問{n}。([^。]+)。', titles[0]) if len(titles) == 1 else None
            check('title_format', bool(title_match))
            topic = title_match[1] if title_match else ''
            check('title_topic_length', 1 <= len(topic) <= 20, len(topic))
            check('title_no_forbidden_words', not TITLE_BANNED.search(topic))
            check('ask_max_60', 0 < len(ask['text']) <= 60, len(ask['text']))
            asks = [s for s in seg if s['role'] == 'ask']
            check('ask_segment_matches_and_max_60', len(asks) == 1 and asks[0]['say'] == ask['text'] and len(asks[0]['say']) <= 60)
            expected_polarity = next((term for term in ['適当でない', '誤っている', '含まれない', '必要としない', '定められていない', '正しい', '適当な'] if term in q['question']), None)
            check('ask_polarity', expected_polarity is None or expected_polarity in ask['text'], expected_polarity)
            legal_names = re.findall(r'「([^」]*(?:法|令|規則|約款|解釈))」', q['question'])
            check('ask_law_names', all(name in ask['text'] for name in legal_names), legal_names)
            guards = ASK_GUARDS.get(n, [])
            check('ask_conditions_obligations_order', all(g in ask['text'] for g in guards), guards)
            check('ask_direction_selection', ask['direction'] == ('other' if n == 65 else 'incorrect' if any(t in q['question'] for t in ['適当でない','誤っている','含まれない','必要としない','定められていない']) else 'correct') and ask['selection'] == ('count' if n == 65 else 'one'))
            answer = str(q['officialAnswerNumber'])
            check('answer_label_matches_data', original['answer_official_label'] == answer == LABELS[q['answer']] and original['answer_data_label'] == q['answer'])
            check('rev37_official_answer', answer == str(official[n - 1]))
            baseline = git_json(REV37_BASELINE, path.relative_to(ROOT))
            check('rev37_protected_content', protected_content(d) == protected_content(baseline))
            check('rev37_post_reveal_rewritten',
                  all(s['say'] != old['say'] for s, old in zip(seg, baseline['segments'])
                      if s['role'] in EDITABLE_ROLES) and d['explanations'] != baseline['explanations'])
            check('rev37_visuals', visual_checks(d, n))
            if q.get('hasImage'):
                figure = figures[n]
                image = ROOT / 'public' / figure['imageUrl'].lstrip('/')
                check('rev37_official_figure', d.get('imageUrls') == q['imageUrls'] == [figure['imageUrl']]
                      and image.is_file() and hashlib.sha256(image.read_bytes()).hexdigest() == figure['sha256'])
            reveal = [s for s in seg if s['role'] == 'reveal']
            check('reveal_label', len(reveal) == 1 and reveal[0]['choice_label'] == answer and reveal[0]['say'].startswith(f'正解は{answer}番。'))
            expected_verdicts = {str(i): ('correct' if (str(i) != answer if ask['direction'] == 'incorrect' else str(i) == answer) else 'incorrect') for i in range(1,5)}
            check('explanation_verdicts', {e['choice_label']:e['verdict'] for e in d['explanations']} == expected_verdicts)
            reason_ids = {s['id'] for s in seg if s['role'] == 'reason'}
            check('reason_modes_and_references', all(e['reason_mode'] in ['detailed','brief','omitted_trivial'] and set(e['covered_by']) <= reason_ids for e in d['explanations']))
            roles = [s['role'] for s in seg]
            check('roles_and_sequence', all(s['role'] in ROLES and set(s['transform_codes']) <= TRANSFORMS for s in seg) and
                  max(i for i,r in enumerate(roles) if r=='choice') < roles.index('ask') < roles.index('reveal') < roles.index('reason') < roles.index('summary') and
                  all(r not in ['reason','summary','reveal'] for r in roles[:roles.index('ask')]))
            check('no_pause_in_script', not any(re.search(r'3秒|三秒|一時停止',s['say']) for s in seg if s['role'] != 'opening_note'))
            if q.get('hasImage'):
                notices = [s for s in seg if s['role']=='figure_notice']
                check('figure_notice_and_overview', len(notices)==1 and notices[0]['say']=='次は図の問題です。画面を見られる方は図をご覧ください。' and any(s['role']=='figure_overview' and s['say'].strip() for s in seg))
            prompt_say = ''.join(s['say'] for s in seg if s['role'] == 'prompt')
            missing = [term for term in PROTECTED if q['question'].count(term) > prompt_say.count(term)]
            check('prompt_protected_words', not missing, missing)
            missing_choices = []
            for s, c in zip(choice_segments, original['choices']):
                missing_choices += [(s['choice_label'], t) for t in PROTECTED if c['text'].count(t) > s['say'].count(t)]
            check('choice_protected_words', not missing_choices, missing_choices)
            check('no_screen_only_phrases', not any(re.search('ここを見て|こちらを見|この赤い|下の表|この図の',s['say']) for s in seg))
            check('distinct_choice_readings', len({s['say'].split('番。',1)[1] for s in choice_segments}) == 4)
            if n==5:
                check('truth_table_full', sum(s['role']=='choice' for s in seg)==4 and all(len(re.findall('[01]',s['say'].split('番。')[1]))==4 for s in choice_segments)
                      and all(x in prompt_say for x in ['エーが0でビーが0','エーが0でビーが1','エーが1でビーが0','エーが1でビーが1']))
            results.append(dict(question_id=qid,status='passed' if not errors else 'failed',title_topic_length=len(topic),ask_length=len(ask['text']),checks=checks,number_unit_audit=audit,errors=errors,sha256=hashlib.sha256(path.read_bytes()).hexdigest()))
        except (OSError, ValueError, KeyError, TypeError, IndexError) as exc:
            results.append(dict(question_id=qid,status='failed',checks=checks,errors=errors+[{'check':'parse_or_structure','detail':str(exc)}]))
    failed = sum(r['status']=='failed' for r in results)
    report = dict(unitId=manifest['unitId'],rev37_baseline=REV37_BASELINE,
                  official_answer_count=len(official),official_figure_count=len(figures),
                  official_pdf_hashes={'questions': receipt['questionSha256'], 'answers': receipt['answerSha256']},checked_at=datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'),source_revision=revision,brief_revision=manifest['brief_revision'],checker='check.py',scope='台本JSONの機械チェック。意味の完全な同一性、ヒントの有無、音声・画面品質の保証ではない。',status='passed' if not failed and not overall_errors else 'failed',question_count=len(results),passed_count=len(results)-failed,failed_count=failed,overall_errors=overall_errors,warnings=[
        '法令基準日は未確認。原データの公式法令参照URLの日付を法令基準日とはしていない。',
        'rev37で公式問題PDFと公式正答PDFを取得し、記録済みSHA-256と一致。公開正答の65問と公式図の切り出し7点を照合。',
        '音声合成・ASR・動画検査と、別モデルによる査読は今回の機械チェックには含まない。',
        '問38は原データで描画空欄が脱落しているため、読みでは空欄という語を補った。originalは変更していない。'
    ],empty_field_policy='conditionsとtransform_codesの空配列、非選択肢segmentのchoice_label=null、正しい肢のerror_span=nullは適用対象なし。必須内容の欠落とは扱わない。',results=results)
    (HERE/'check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({k:report[k] for k in ['status','question_count','passed_count','failed_count','overall_errors']}, ensure_ascii=False))
    for r in results:
        if r['errors']:
            print(r['question_id'],json.dumps(r['errors'],ensure_ascii=False))
    return 1 if report['status']=='failed' else 0

if __name__=='__main__':
    sys.exit(main())
