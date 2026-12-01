#!/usr/bin/env python3
"""台本のみの再実行可能な検査。実行: python3 video-scripts/gyosei-2025a-gakka-full/check.py
正本は manifest.source_revision の git オブジェクト。ネット接続・依存ライブラリ不要。
空の conditions、非該当 choice_label/error_span は R5 の任意性に従い許容する。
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
ALLOWED_ROLES = set('title figure_notice prompt condition figure_overview choice ask reveal reason summary recap opening_note cta'.split())
TRANSFORMS = set('format label number_unit formula figure oral_reference oral_syntax'.split())
FORBIDDEN_TITLE = re.compile(r'区別する|比較する|読む|考える|選ぶ|選んで|当てはまらないもの|正解|誤り|正しいもの|誤っているもの|妥当なもの|妥当でないもの|適切なもの|不適切なもの|ポイント|見分け|覚え方')
RAW_SYMBOL = re.compile(r'[⇒→←↔≦≧≤≥≠＝=＋+×÷ΩΩ①-⑳㉑-㊿❶-❿○◯〇×＊*〜～%％／/\\<>＜＞\[\]{}_^#]|[A-Za-zＡ-Ｚａ-ｚ]|[\u0370-\u03ff\u2200-\u22ff]')
PROTECTED = re.compile(r'誤っている|正しい|妥当でない|妥当|不適切|適切|できない|できる|しなければならない|してはならない|しなくてもよい|することができる|以上|超える|未満|以下|以前|以後|ただし|原則|例外|除く|限り|のみ|必ず|全て|いずれか|少なくとも')

def git_show(revision, path):
    return subprocess.check_output(['git', 'show', f'{revision}:{path}'], cwd=ROOT, text=True)

def load_json(path):
    # Reject duplicate keys instead of silently accepting the final occurrence.
    def unique(pairs):
        result = {}
        for key, value in pairs:
            if key in result:
                raise ValueError(f'duplicate JSON key: {key}')
            result[key] = value
        return result
    return json.loads(path.read_text(), object_pairs_hook=unique)

def compact(text):
    return re.sub(r'\s+', '', text)

def tokens(text):
    return collections.Counter(PROTECTED.findall(compact(text)))

def expected_direction(q):
    p = compact(q['question'])
    if '妥当でないもの' in p or '誤っているもの' in p:
        return 'incorrect'
    return 'other' if q['type'] == 'native-b' else 'correct'

def canon(s,d):
 s=re.sub(r'\s','',s)
 if d['question_id'].endswith('-q49'):
  s=s.replace('U.S.AgencyforInternationalDevelopment','ユーエスエージェンシーフォーインターナショナルディベロップメント')
 if d['question_id'].endswith('-q5'):
  s=s.replace('選択肢は、空欄ア、空欄イ、空欄ウ、空欄エの順です。','アイウエ')
 for sym in sorted(d.get('symbols',[]),key=lambda x:len(x['literal']),reverse=True):
  literal=re.sub(r'\s','',sym['literal'])
  if re.search('[A-Za-zＡ-Ｚ]',literal):s=s.replace(literal,re.sub(r'\s','',sym['reading']))
 for a,b in {'最三小判':'最高裁判所第三小法廷判決','最二小判':'最高裁判所第二小法廷判決','最一小判':'最高裁判所第一小法廷判決','最大判':'最高裁判所大法廷判決','民集':'民事判例集','頁':'ページ','％':'パーセント','①':'一つ目','②':'二つ目','〜':'から','～':'から'}.items():s=s.replace(a,b)
 s=re.sub(r'([アイウエオ])・([アイウエオ])', r'\1と\2', s)
 s=s.replace('引用の省略','').replace('空欄','').replace('記述','')
 return ''.join(c for c in s if unicodedata.category(c)[0] in ['L','N'] and c not in '①②')

def run():
    manifest = load_json(UNIT / 'manifest.json')
    source = git_show(manifest['source_revision'], 'data/questions/gyosei/2025.ts')
    questions = json.JSONDecoder().raw_decode(source.split(' = ', 1)[1].strip())[0]
    by_id = {q['id']: q for q in questions}
    brief = json.loads(git_show(manifest['brief_revision'], 'ops/video/cloud-units.json'))
    expected_unit = next(u for group in brief.values() for u in group if u['unitId'] == UNIT.name)
    global_errors = []
    if manifest['questionIds'] != expected_unit['questionIds']:
        global_errors.append('manifest questionIds/order != cloud-units')
    if manifest['channel'] != '@kakomon-ai-money' or manifest['channel'] != expected_unit['channelHandle']:
        global_errors.append('channel mismatch')
    actual_ids = {p.stem for p in (UNIT / 'reading').glob('*.json')}
    if actual_ids != set(manifest['questionIds']):
        global_errors.append('missing or extra reading files')
    results = []
    for qid in manifest['questionIds']:
        failures = []
        warnings = []
        tests = {}
        def check(name, ok, detail=None):
            tests[name] = {'passed': bool(ok)}
            if detail is not None:
                tests[name]['detail'] = detail
            if not ok:
                failures.append(name)
        try:
            d = load_json(UNIT / 'reading' / f'{qid}.json')
            q = by_id[qid]
            native = q['type'] == 'native-b'
            choice_data = ([(c['id'], c['label']) for c in q['nativeB']['candidates']] if native else [(str(i), v) for i, v in enumerate(q['choices'].values(), 1)])
            check('required_fields', all(d.get(k) for k in ['question_id', 'source_revision', 'source', 'original', 'ask', 'segments', 'explanations'])
                  and all(d['source'].get(k) for k in ['paper_url', 'answer_url', 'law_reference_date'])
                  and all(d['ask'].get(k) for k in ['text', 'direction', 'selection'])
                  and all(k in d['original'] for k in ['prompt', 'conditions', 'choices', 'answer_official_label']))
            check('identity_and_revision', d['question_id'] == qid and d['source_revision'] == manifest['source_revision'])
            check('source_urls_and_date', d['source']['paper_url'] == q['sourcePdfUrl'] and d['source']['answer_url'] == q['sourceAnswerUrl'] and d['source']['law_reference_date'] == q['lawReferenceDate'])
            check('original_prompt_exact', d['original']['prompt'] == q['question'])
            check('original_choices_exact', [(c['label_official'], c['text']) for c in d['original']['choices']] == choice_data)
            check('official_answer', d['original']['answer_official_label'] == q['officialAnswerNumber'])
            if not native:
                official_index = int(q['officialAnswerNumber']) - 1
                check('internal_key_to_official_label', list(q['choices'])[official_index] == q['answer'])
            segments = d['segments']
            ids = {s['id'] for s in segments}
            check('segments_required', all(all(k in s for k in ['id', 'role', 'source_ref', 'say', 'transform_codes', 'choice_label']) and s['id'] and s['source_ref'] and s['say'].strip() and s['transform_codes'] for s in segments) and len(ids) == len(segments))
            check('roles_and_transforms', all(s['role'] in ALLOWED_ROLES and set(s['transform_codes']) <= TRANSFORMS for s in segments))
            spoken_prompt = [s for s in segments if s['role'] == 'prompt' and s['source_ref'] == 'prompt']
            covered_chars = set()
            ordered_spans = []
            for s in spoken_prompt:
                start, end = s['source_span']
                ordered_spans.append((start, end))
                if 0 <= start < end <= len(q['question']):
                    covered_chars.update(range(start, end))
            prompt_full = all(i in covered_chars for i, ch in enumerate(q['question']) if not ch.isspace())
            check('source_ref_prompt_coverage', bool(spoken_prompt) and prompt_full and ordered_spans == sorted(ordered_spans))
            spoken_choices = [s for s in segments if s['role'] == 'choice']
            expected_labels = [c[0] for c in choice_data]
            check('source_ref_all_choices', [(s['choice_label'], s['source_ref']) for s in spoken_choices] == [(label, f'choices[{label}]') for label in expected_labels])
            check('conditions_coverage', all(any(s['role'] == 'condition' and s['source_ref'] == f'conditions[{i}]' for s in segments) for i in range(len(d['original']['conditions']))))
            protected_ok = tokens(q['question']) == tokens(''.join(s['say'] for s in spoken_prompt))
            numbers_ok = collections.Counter(re.findall(r'[0-9]+', q['question'])) == collections.Counter(re.findall(r'[0-9]+', ''.join(s['say'] for s in spoken_prompt)))
            for (_, original_text), s in zip(choice_data, spoken_choices):
                speech = re.sub(r'^\d+番。', '', s['say'])
                protected_ok &= tokens(original_text) == tokens(speech)
                numbers_ok &= collections.Counter(re.findall(r'[0-9]+', original_text)) == collections.Counter(re.findall(r'[0-9]+', speech))
            check('protected_words_preserved', protected_ok)
            check('numbers_preserved', numbers_ok)
            content_matches = canon(q['question'], d) == canon(''.join(s['say'] for s in spoken_prompt), d)
            for (label, original_text), choice_segment in zip(choice_data, spoken_choices):
                speech = re.sub(r'^\d+番。', '', choice_segment['say'])
                if q['qNumber'] == 5:
                    speech = re.sub(r'空欄[アイウエ]は', '', speech)
                content_matches &= canon(original_text, d) == canon(speech, d)
            check('full_text_after_documented_oral_transforms', content_matches)

            check('choice_labels_spoken', all(s['say'].startswith(f'{s["choice_label"]}番。') for s in spoken_choices))
            symbol_hits = [{'id': s['id'], 'symbols': sorted(set(RAW_SYMBOL.findall(s['say'])))} for s in segments if RAW_SYMBOL.search(s['say'])]
            check('no_raw_symbols_in_say', not symbol_hits, symbol_hits)
            titles = [s['say'] for s in segments if s['role'] == 'title']
            title_match = re.fullmatch(rf'問{q["qNumber"]}。([^。\n]+)。', titles[0]) if len(titles) == 1 else None
            topic = title_match[1] if title_match else ''
            check('title_format', bool(title_match))
            check('title_topic_max_20', bool(topic) and len(topic) <= 20, {'topic': topic, 'length': len(topic), 'limit': 20})
            banned = FORBIDDEN_TITLE.findall(topic)
            check('title_forbidden_terms', not banned, banned)
            # Noun-phrase/title-hint screening is deliberately a lexical heuristic.
            check('title_noun_phrase_screen', not re.search(r'(?:する|できる|できない|である|ください|ましょう)$|[?？]', topic))
            asks = [s for s in segments if s['role'] == 'ask']
            check('ask_max_60', 0 < len(d['ask']['text']) <= 60, {'length': len(d['ask']['text']), 'limit': 60})
            check('ask_segment_max_60', len(asks) == 1 and 0 < len(asks[0]['say']) <= 60 and asks[0]['say'] == d['ask']['text'])
            direction = expected_direction(q)
            check('ask_direction', d['ask']['direction'] == direction)
            polarity = next((t for t in ['妥当でない', '誤っている', '正しい', '妥当な'] if t in compact(q['question'])), None)
            check('ask_original_polarity', polarity is None or polarity in d['ask']['text'])
            intro = compact(q['question'].split('。')[0])
            law_names = [law for law in ['裁判員法', '行政手続法', '行政不服審査法', '行政機関情報公開法', '国家賠償法', '民法', '商法', '会社法', '行政書士法', '戸籍法', '個人情報保護法'] if law in intro]
            check('ask_law_names', all(law in d['ask']['text'] for law in law_names), law_names)
            check('ask_selection', d['ask']['selection'] == 'one' and (not native or d['ask'].get('selection_scope') == 'each_blank') and (native or '一つ' in d['ask']['text']))
            reveals = [s for s in segments if s['role'] == 'reveal']
            check('reveal_label', len(reveals) == 1 and reveals[0]['choice_label'] == q['officialAnswerNumber'])
            if native:
                candidates = dict(choice_data)
                expected_slots = [{'slot': slot['label'], 'label_official': slot['answer']} for slot in q['nativeB']['slots']]
                check('native_b_slot_answers', d['original']['answer_slots'] == expected_slots and all(f'空欄{x["slot"]}が{x["label_official"]}番、{candidates[x["label_official"]]}' in reveals[0]['say'] for x in expected_slots))
            else:
                check('reveal_spoken_label', reveals[0]['say'].startswith(f'正解は{q["officialAnswerNumber"]}番。'))
            exps = d['explanations']
            check('explanation_fields', all(all(k in e for k in ['choice_label', 'verdict', 'judgement_span', 'error_span', 'reason_mode', 'covered_by']) and e['judgement_span'] and e['covered_by'] and e['reason_mode'] in ['detailed', 'brief', 'omitted_trivial'] and e['verdict'] in ['correct', 'incorrect'] for e in exps))
            check('explanation_all_choices', [e['choice_label'] for e in exps] == expected_labels)
            check('explanation_references', all(set(e['covered_by'] if isinstance(e['covered_by'], list) else [e['covered_by']]) <= ids for e in exps))
            if native:
                correct_labels = {s['answer'] for s in q['nativeB']['slots']}
            elif d.get('statement_judgements') or q['qNumber'] == 5:
                correct_labels = {q['officialAnswerNumber']}
            elif direction == 'incorrect':
                correct_labels = set(expected_labels) - {q['officialAnswerNumber']}
            else:
                correct_labels = {q['officialAnswerNumber']}
            check('explanation_verdicts', all((e['verdict'] == 'correct') == (e['choice_label'] in correct_labels) for e in exps))
            roles = [s['role'] for s in segments]
            reveal_pos = roles.index('reveal')
            check('reading_order', max(i for i, r in enumerate(roles) if r == 'choice') < roles.index('ask') < reveal_pos and all(r not in ['reason', 'summary'] for r in roles[:reveal_pos]) and all(r not in ['prompt', 'choice', 'ask'] for r in roles[reveal_pos+1:]))
            check('no_wait_utterance', not any(re.search(r'3秒|三秒|考える時間|お待ちください', s['say']) for s in segments))
            dependent = [s['id'] for s in segments if s['role'] != 'figure_notice' and re.search(r'この図|こちらを|ここを見|下の表|ご覧ください', s['say'])]
            if q.get('hasImage'):
                check('figure_notice_and_overview', any(s['role'] == 'figure_notice' and s['say'] == '次は図の問題です。画面を見られる方は図をご覧ください。' for s in segments) and any(s['role'] == 'figure_overview' for s in segments) and bool(d.get('figures')))
            check('no_screen_only_reference', not dependent, dependent)
            if q['qNumber'] == 29:
                warnings.append({'code': 'source_wording', 'message': '記述エの「丁はＡからＢに寄託」は原文どおり保持。解説で公式正答に従う旨を注記。'})
            results.append({'question_id': qid, 'passed': not failures, 'checks': tests, 'failures': failures, 'warnings': warnings, 'sha256': hashlib.sha256((UNIT / 'reading' / f'{qid}.json').read_bytes()).hexdigest()})
        except (ValueError, KeyError, TypeError, IndexError, OSError) as error:
            results.append({'question_id': qid, 'passed': False, 'checks': tests, 'failures': failures + [str(error)], 'warnings': warnings})
    source_audit = load_json(UNIT / 'source-check.json')
    if not (source_audit['all_prompts_and_choices_match'] and source_audit['all_official_answers_match']):
        global_errors.append('official source comparison mismatch')
    failure_count = sum(len(r['failures']) for r in results) + len(global_errors)
    report = {'unitId': manifest['unitId'], 'channel': manifest['channel'], 'checked_at': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'source_revision': manifest['source_revision'], 'brief_revision': manifest['brief_revision'], 'status': 'pass' if failure_count == 0 else 'fail', 'question_count': len(results), 'passed_questions': sum(r['passed'] for r in results), 'failure_count': failure_count, 'warning_count': sum(len(r['warnings']) for r in results), 'global_failures': global_errors, 'scope': 'JSON台本の合成前検査。音声・映像は未生成。', 'limits': ['source_refの文字範囲、数値、保護語を照合。任意の意味の変化を完全に判定するものではない。', 'titleの禁止語・名詞句・ヒント検査は字句上の検査と編集時の確認。意味的な先出しを完全に判定するものではない。', '解説は指定revisionの既存解説を基に構成。公式正答は別途主催者HTMLと全53問照合。', '別モデル査読・VOICEVOX query・ASR・無音・音量・フレーム検査はこの台本作成の対象外で、未実施。'], 'results': results}
    audit = UNIT / 'source-check.json'
    if audit.exists():
        report['official_source_check'] = load_json(audit)
    (UNIT / 'check.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps({k: report[k] for k in ['status', 'question_count', 'passed_questions', 'failure_count', 'warning_count']}, ensure_ascii=False))
    for r in results:
        if not r['passed']:
            print(r['question_id'], r['failures'])
    return 1 if failure_count else 0

if __name__ == '__main__':
    sys.exit(run())
