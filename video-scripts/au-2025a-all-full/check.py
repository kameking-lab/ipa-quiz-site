#!/usr/bin/env python3
"""Validate only this unit. Standard library only; writes check.json beside this file.

Run: python video-scripts/au-2025a-all-full/check.py [--source-git-dir PATH]
The optional bare repository must contain the source_revision and brief_revision.
This is a script-stage check; it does not claim audio/ASR or semantic review.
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

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parents[1]
REVISION_BASELINE = 'b8dec90a0f5a4827b7d5310843a4f2707a8fa932'
ROLES = {'title','figure_notice','prompt','condition','figure_overview','choice','ask',
         'reveal','reason','summary','recap','opening_note','cta'}
TRANSFORMS = {'format','label','number_unit','formula','figure','oral_reference','oral_syntax'}
RAW = re.compile(r'[⇒⇔→←≦≧≤≥①-⑳Ωωρ×÷±＝=<>＋+*/_^\\|\[\]{}（）()%％\u0300-\u036f]|[A-Za-z]')
NUMBER_READINGS = {'19011':'いちきゅうゼロいちいち','27002':'にーななゼロゼロにー',
                   '9251':'きゅうにーごーいち','27000':'にーななゼロゼロゼロ','0160':'ゼロいちろくゼロ'}
PROTECTED = ['最も','正しい','間違っている','適切','不適切','誤っている','適当でない',
             'できる','できない','しなければならない','してはならない','しなくてもよい',
             '以上','超える','未満','以下','以前','以後','まで','から','のみ','だけ','限り',
             '必ず','原則','例外','除く','ただし','全て','いずれか','少なくとも']


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source-git-dir')
    args = parser.parse_args()
    git = ['git'] + (['--git-dir=' + args.source_git_dir] if args.source_git_dir else [])

    def show(revision, path):
        return subprocess.check_output(git + ['show', revision + ':' + path], cwd=REPO, text=True)

    manifest = json.loads((ROOT/'manifest.json').read_text())
    rev = manifest['source_revision']
    brief = json.loads(show(manifest['brief_revision'], 'ops/video/cloud-units.json'))
    unit = next(u for u in brief['@kakomon-ai'] if u['unitId'] == manifest['unitId'])
    source = {}
    for path in manifest['source_paths']:
        text = show(rev, path)
        source.update({q['id']:q for q in json.loads(text[text.index('[\n'):text.rindex(']')+1])})
    expected = unit['questionIds']
    excluded = {q['questionId'] for q in unit['exclusions']['questions']}
    failures, warnings, results = [], [], []

    def check(ok, name, qid=None, detail=None):
        if not ok:
            failures.append({'question_id':qid, 'check':name, 'detail':detail})
        return bool(ok)

    check(manifest['channel'] == unit['channelHandle'], 'channel')
    check(manifest['questionIds'] == expected, 'question_ids_and_order')
    check(not (set(expected) & excluded), 'exclusions')
    check({p.stem for p in (ROOT/'reading').glob('*.json')} == set(expected), 'files_exactly_match_unit')
    check(bool(manifest['created_at']) and re.fullmatch('[0-9a-f]{40}', rev), 'manifest_required')
    official_map = manifest['official_answer_labels']
    held = {entry['question_id']: entry for entry in manifest['held']}
    released = {entry['question_id']: entry for entry in manifest.get('audit_released', [])}
    for qid, entry in released.items():
        text = show(entry['source_revision'], entry['data_path'])
        current = next(q for q in json.loads(text[text.index('[\n'):text.rindex(']') + 1]) if q['id'] == qid)
        source[qid] = current
    for qid in expected:
        per = {}
        q = source[qid]
        path = ROOT/'reading'/(qid+'.json')
        try:
            d = json.loads(path.read_text())
        except (OSError, ValueError) as exc:
            check(False, 'json_parse', qid, str(exc))
            continue
        def c(ok, name, detail=None):
            passed = check(ok, name, qid, detail)
            per[name] = per.get(name, True) and passed
        c(all(d.get(k) for k in ['question_id','source_revision','source','original','ask','segments','explanations']), 'required_top_level')
        c(d['question_id'] == qid and d['source_revision'] == released.get(qid, {}).get('source_revision', rev), 'id_and_revision')
        c(all(d['source'].get(k) for k in ['paper_url','answer_url']), 'required_source')
        original = d['original']
        c(original == {'prompt':q['question'],'conditions':[], 'choices':[
            {'label_official':k,'text':v} for k,v in q['choices'].items()],
            'answer_official_label':q['answer']}, 'original_exactly_matches_data')
        c(original['answer_official_label'] == q['answer'], 'original_answer_matches_data')
        c(bool(d['ask'].get('text')) and d['ask']['direction'] in ['correct','incorrect','other'] and
          d['ask']['selection'] in ['one','all','count'], 'required_ask')
        segments = d['segments']
        c(all(all(s.get(k) for k in ['id','role','source_ref','say']) and
              isinstance(s.get('transform_codes'),list) and bool(s['transform_codes']) and
              set(s['transform_codes']) <= TRANSFORMS and 'choice_label' in s for s in segments), 'required_segments')
        c(len({s['id'] for s in segments}) == len(segments), 'unique_segment_ids')
        c(all(s['role'] in ROLES for s in segments), 'allowed_roles')
        roles = [s['role'] for s in segments]
        c(all(roles.count(role)==1 for role in ['title','ask','reveal','summary']), 'single_core_segments')
        c(roles.index('ask') < roles.index('reveal') < roles.index('summary'), 'ask_reveal_summary_order')
        pre = segments[:roles.index('ask')]
        c(any(s['role']=='prompt' and s['source_ref']=='prompt' for s in pre), 'prompt_source_ref')
        choices = [s for s in pre if s['role']=='choice']
        c([s['choice_label'] for s in choices] == list(q['choices']), 'choice_labels_and_order')
        c(all(any(s['source_ref']=='choices['+label+']' and s['choice_label']==label and s['say'].startswith(label+'。')
                      for s in choices) for label in q['choices']), 'all_choices_source_refs')
        raw = [{'segment':s['id'],'symbols':sorted(set(RAW.findall(s['say'])))}
               for s in segments if RAW.search(s['say'])]
        c(not raw, 'no_raw_symbols_in_say', raw)
        before = ''.join(s['say'] for s in pre if s['role']=='prompt')
        c(all(before.count(word) >= q['question'].count(word) for word in PROTECTED), 'prompt_protected_words')
        # Values are digits in prompt/choice readings, even where explanations use kanji.
        normalize = lambda text: re.sub(r'(?<=\d),(?=\d)', '',text)
        values = re.findall(r'\d+(?:\.\d+)?', re.sub(r'[A-Za-z][A-Za-z0-9/]*', '', normalize(q['question'])))
        c(all(before.count(n) + before.count(NUMBER_READINGS.get(n, '\x00')) >= values.count(n) for n in set(values)), 'prompt_numeric_values')
        for choice in choices:
            label = choice['choice_label']
            cnums = re.findall(r'\d+(?:\.\d+)?', re.sub(r'[A-Za-z][A-Za-z0-9/]*', '', normalize(q['choices'][label])))
            # Formula recovery has its own exact source mapping in the manifest.
            if qid != 'au-2025a-am1-q3':
                c(all(n in choice['say'] for n in cnums), 'choice_numeric_values_'+label)
        reveal = next(s for s in segments if s['role']=='reveal')
        official = official_map[qid]
        c(reveal['choice_label'] == official and reveal['say'].startswith('正解は'+official+'。'), 'reveal_matches_official')
        data_match = reveal['choice_label'] == q['answer']
        per['reveal_matches_data'] = data_match
        if not data_match:
            warnings.append({'question_id':qid,'check':'reveal_matches_data','data_label':q['answer'],
                             'spoken_label':reveal['choice_label'],'official_label':official,
                             'detail':'データと公式解答が不一致。originalはデータを保持。発話は公式解答に従い理由で注記。'})
        ex = d['explanations']
        c([e['choice_label'] for e in ex] == list(q['choices']), 'all_explanations')
        c(all(e['verdict'] == ('correct' if e['choice_label']==official else 'incorrect') for e in ex), 'verdicts_match_official')
        c(all(e['judgement_span'] and e['judgement_span'] in q['choices'][e['choice_label']] and
              'error_span' in e and e['reason_mode'] in ['detailed','brief','omitted_trivial'] and e['covered_by'] and
              all(any(s['id']==sid and s['role']=='reason' for s in segments) for sid in e['covered_by']) for e in ex), 'required_explanations')
        c(all(not e['error_span'] or e['error_span'] in q['choices'][e['choice_label']] for e in ex), 'error_spans_exist')
        for f in d.get('figures',[]):
            c(any(s['role']=='figure_notice' and s['say']=='次は図の問題です。画面を見られる方は図をご覧ください。' for s in pre)
              and any(s['role']=='figure_overview' and s['source_ref']==f['id'] for s in pre), 'figure_notice_and_overview')
            c(f['audio_mode']=='full' if f['kind'] in ['table','formula'] else f['audio_mode'] in ['full','overview'], 'figure_audio_mode')
        c(not any(re.search('この図の|ここを見て|下の表|こちらの図',s['say']) for s in segments), 'no_screen_only_references')
        c(not any(re.search('3秒|三秒|考える時間|考えてください',s['say']) for s in segments), 'no_waiting_cue')
        c(all(s['role']!='opening_note' or qid==expected[0] for s in segments) and
          all(s['role']!='cta' or qid==expected[-1] for s in segments), 'opening_and_cta_placement')
        editable = {'reveal', 'reason', 'summary'}
        def protected(doc):
            return {key: ([dict(seg, say=None) if seg['role'] in editable else seg for seg in value]
                          if key == 'segments' else value)
                    for key, value in doc.items() if key not in {'explanations', 'visuals', 'original_pages', 'imageUrls'}}

        prior = json.loads(show(REVISION_BASELINE, path.relative_to(REPO).as_posix()))

        title_fixes = {
            'au-2025a-am1-q28': ('生産システムの三つの層', '生産システムの3つの層'),
            'au-2025a-am2-q8': ('三つのラインの役割', '3つのラインの役割'),
        }
        if qid in title_fixes:
            before_title, after_title = title_fixes[qid]
            for segment in prior["segments"]:
                if segment["role"] == "title":
                    segment["say"] = segment["say"].replace(before_title, after_title)
            if isinstance(prior.get("title"), str):
                prior["title"] = prior["title"].replace(before_title, after_title)
        if qid in released:
            prior['source_revision'] = d['source_revision']
            prior['original']['answer_official_label'] = q['answer']
            prior.pop('answer_discrepancy', None)
            for segment in prior['segments']:
                if segment['role'] == 'reveal':
                    segment.update(choice_label=q['answer'], source_ref=f"choices[{q['answer']}]")
        if qid in held:
            c(d == prior and held[qid]['data_label'] == q['answer'] and held[qid]['official_label'] == official and q['answer'] != official, 'held_document_preserved')
        else:
            c(data_match, 'eligible_answer_labels_match')
            c(protected(prior) == protected(d), 'protected_reading')
            unchanged = [a['id'] for a, b in zip(segments, prior['segments']) if a['role'] in editable and a['say'] == b['say']]
            c(not unchanged, 'post_answer_revised', unchanged)
            images = q.get('imageUrls') or []
            c(d.get('imageUrls', []) == images and all((REPO / 'public' / url.lstrip('/')).is_file() for url in images), 'original_image_urls')
        visuals = d.get('visuals', [])
        available = {seg['id'] for seg in segments if seg['role'] in {'reason', 'summary', 'recap'}}
        used = set()
        for slide in visuals:
            targets = slide['after_segment']
            targets = set(targets if isinstance(targets, list) else [targets])
            c(targets and targets <= available and used.isdisjoint(targets)
              and 1 <= len(slide['rows']) <= 4 and all(len(row) >= 2 and all(row) for row in slide['rows']), 'visuals_structure')
            used.update(targets)
        if qid in {f'au-2025a-am1-q{n}' for n in (1, 3, 7, 10, 19, 29)}:
            c(any(v.get('pinned_numbers') for v in visuals), 'calculation_pins')
        if qid in {f'au-2025a-am1-q{n}' for n in (3, 7, 29)}:
            c(any(f['kind'] == 'figure' and (ROOT / f['path']).is_file() for f in d.get('original_pages', [])), 'official_figure_available')
        status = 'FAIL' if any(r.get('question_id') == qid for r in failures) else 'HELD' if qid in held else 'PASS'
        results.append({'question_id':qid,'status':status,'checks':per,'sha256':hashlib.sha256(path.read_bytes()).hexdigest()})
    counts = Counter(k for r in results for k,v in r['checks'].items() if v)
    report = {'unitId':manifest['unitId'],'checked_at':datetime.now(timezone.utc).isoformat(),
              'source_revision':rev,'brief_revision':manifest['brief_revision'],
              'status':'FAIL' if failures else ('PASS_WITH_HELD' if held else 'PASS'),
              'revision_baseline':REVISION_BASELINE,'held':manifest['held'],
              'counts':dict(Counter(r['status'] for r in results)),
              'question_count':len(results),'failure_count':len(failures),'warning_count':len(warnings),
              'pass_counts':dict(counts),'failures':failures,'warnings':warnings,
              'limitations':['source_refの網羅は確認するが意味の完全一致を自動証明するものではない。',
                             '音声合成、ASR、無音、音量、画面、別モデル査読は未実施。',
                             '公式正答は公表PDFを照合してmanifestに転記。機械検査ではその転記値に照合。'],
              'reading_corrections':manifest['reading_corrections'], 'questions':results}
    (ROOT/'check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({k:report[k] for k in ['status','question_count','failure_count','warning_count']},ensure_ascii=False))
    for f in failures:
        print(json.dumps(f,ensure_ascii=False))
    return bool(failures)


if __name__ == '__main__':
    sys.exit(main())
