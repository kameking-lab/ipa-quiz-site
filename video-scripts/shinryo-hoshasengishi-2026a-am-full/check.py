#!/usr/bin/env python3
"""台本の静的検査。実行: python3 <このファイル> [--source-git-dir /path/to/bare.git]

音声合成・ASR・映像検査や別モデル査読の合格を意味しない。
原文のconditionsは、画像中の表を台本側で全文転記した追加条件である。
verdictは、incorrect方向では命題の真偽、それ以外では設問への適合を表す。
原本SHAが手元にない場合は、同一blobのorigin/mainのみ代用可能。
"""
import argparse
import collections
import datetime
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys

BASE = Path(__file__).resolve().parent
ROOT = BASE.parents[1]
ROLES = {'title','figure_notice','prompt','condition','figure_overview','choice','ask','reveal','reason','summary','recap','opening_note','cta'}
TRANSFORMS = {'format','label','number_unit','formula','figure','oral_reference','oral_syntax'}
RAW = re.compile(r'[⇒⇔→←↑↓≦≧≤≥Ωαβγπμ×÷＋＝－−/／<>〈〉［］①-⑳⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺₀-₉√∫^*%=]|[A-Za-zＡ-Ｚａ-ｚ]')
TITLE_BANNED = re.compile(r'正解|正答|答え|区別|比較|読む|考える|選ぶ|選べ|選択せよ|当てはま|あてはま|一つ選|二つ選|正しいもの|誤っているもの|ないもの|求める|見分け|判断する|確認する|解説|ポイント|について|どれか')
PROTECTED = ['誤っている','正しい','できない','できる','最もなりにくい','頻度が低い','最も多い','最も高い','禁忌','超える']
LAWS = ['診療放射線技師法','電離放射線障害防止規則','医療法施行規則']
NOTICE = '次は図の問題です。画面を見られる方は図をご覧ください。'


def nonempty(v):
    return v is not None and (not isinstance(v, (str, list, dict)) or bool(v))


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--source-git-dir')
    args = ap.parse_args()
    manifest = json.loads((BASE/'manifest.json').read_text())
    git = ['git', '--git-dir='+args.source_git_dir] if args.source_git_dir else ['git','-C',str(ROOT)]
    def show(ref):
        return subprocess.check_output(git+['show',ref], stderr=subprocess.DEVNULL)
    def blob_id(raw):
        return hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()
    data_path = manifest['source_files'][0]
    revision_used = manifest['source_revision']
    try:
        raw = show(revision_used+':'+data_path)
    except subprocess.CalledProcessError:
        raw = show('origin/main:'+data_path)
        revision_used = subprocess.check_output(git+['rev-parse','origin/main'], text=True).strip()
    if blob_id(raw) != manifest['source_blob']:
        raise SystemExit('正本blobが不一致です。manifest記載のsource_revisionを取得してください。')
    questions = {q['id']:q for q in json.loads(raw)}
    brief = json.loads(show(manifest['brief_revision']+':ops/video/cloud-units.json'))
    unit = next(u for arr in brief.values() for u in arr if u['unitId']==manifest['unitId'])
    errors, warnings, results = [], [], []
    def check(ok, code, detail, local=None):
        if not ok:
            issue = {'code':code,'detail':detail}
            errors.append(issue)
            if local is not None: local.append(issue)
    check(manifest['questionIds']==unit['questionIds'], 'manifest_order', 'unitのquestionIdsと順番を照合')
    check(manifest['channel']==unit['channelHandle'], 'manifest_channel', 'channelを照合')
    for key in ['unitId','channel','questionIds','created_at','source_revision']:
        check(nonempty(manifest.get(key)), 'manifest_required', key)
    datetime.datetime.fromisoformat(manifest['created_at'])
    ids = manifest['questionIds']
    paths = {p.stem:p for p in (BASE/'reading').glob('*.json')}
    check(set(paths)==set(ids), 'question_set', 'readingのファイル集合とmanifestを照合')
    for qid in ids:
        local=[]
        if qid not in paths: continue
        try:
            d = json.loads(paths[qid].read_text())
        except (ValueError, OSError) as exc:
            check(False,'json',f'{qid}: {exc}',local)
            continue
        q=questions[qid]; n=q['qNumber']; ss=d.get('segments',[])
        for key in ['question_id','source_revision','source','original','ask','segments','explanations']:
            check(nonempty(d.get(key)), 'required', f'{qid}: {key}', local)
        check(d['question_id']==qid and d['source_revision']==manifest['source_revision'],'identity',qid,local)
        expected={'prompt':q['question'],'conditions':d['original']['conditions'],
                  'choices':[{'label_official':str(i+1),'text':v} for i,v in enumerate(q['choices'].values())],
                  'answer_official_label':q['officialAnswerNumber']}
        check(d['original']==expected,'original_match',qid,local)
        check(isinstance(d['original']['conditions'],list),'conditions_type',qid,local)
        for key,src in [('paper_url','sourcePdfUrl'),('answer_url','sourceAnswerUrl')]:
            check(nonempty(d['source'].get(key)) and d['source'][key]==q[src], 'source_url',f'{qid}: {key}',local)
        if q.get('lawReferenceDate'):
            check(d['source'].get('law_reference_date')==q['lawReferenceDate'],'law_date',qid,local)
        by_id={s['id']:s for s in ss}; by_role=collections.defaultdict(list)
        check(len(by_id)==len(ss),'unique_segment_ids',qid,local)
        for s in ss:
            for key in ['id','role','source_ref','say','transform_codes']:
                check(nonempty(s.get(key)),'segment_required',f'{qid}: {s.get("id")}/{key}',local)
            check('choice_label' in s,'segment_choice_label_field',f'{qid}: {s["id"]}',local)
            check(s['role'] in ROLES,'role',f'{qid}: {s["id"]}',local)
            check(set(s['transform_codes'])<=TRANSFORMS,'transform_code',f'{qid}: {s["id"]}',local)
            by_role[s['role']].append(s)
            check(not RAW.search(s['say']),'raw_symbol',f'{qid}: {s["id"]}: {s["say"]}',local)
            if s['role']!='figure_notice':
                check(not re.search(r'ここを見|こちら|この図|画面の|画面右|画面左|ご覧ください',s['say']), 'screen_dependency',f'{qid}: {s["id"]}',local)
            check(not re.search(r'考える(?:時間|間)|三秒待|3秒待',s['say']),'no_pause_narration',f'{qid}: {s["id"]}',local)
        for role in ['title','prompt','ask','reveal','reason','summary']:
            check(bool(by_role[role]),'required_role',f'{qid}: {role}',local)
        check(len(by_role['title'])==1 and len(by_role['ask'])==1 and len(by_role['reveal'])==1,'single_role',qid,local)
        title=by_role['title'][0]['say']; m=re.fullmatch(r'問([1-9][0-9]*)。([^。]+)。',title)
        title_ok=bool(m and int(m[1])==n and 1<=len(m[2])<=20 and not TITLE_BANNED.search(m[2]))
        check(title_ok,'title_rule',f'{qid}: {title}',local)
        ask=d['ask']
        check(nonempty(ask.get('text')) and len(ask['text'])<=60,'ask_length',f'{qid}: {len(ask["text"])}文字',local)
        check(ask.get('direction') in ['correct','incorrect','other'] and ask.get('selection') in ['one','all','count'],'ask_enum',qid,local)
        for word in PROTECTED+LAWS:
            if word in q['question']:
                check(word in ask['text'],'ask_protected_word',f'{qid}: {word}',local)
        # 同じ英字でも単位・変数・撮像法では読みが違う。既知の誤変換を検出。
        narration=''.join(s['say'] for s in ss)
        check(not re.search(r'テスラ\s*[12]\s*強調|成人テスラ|ワット[123]|ワットイービー|ヨウ素[^。]*マイナス(?:アドステロール|エムアイビージー)|テクネチウム[^。]*マイナス', narration),'contextual_reading',qid,local)
        if '［J］' in q['question'] or re.search(r'\sJ',q['question']):
            check('ジュール' in by_role['prompt'][0]['say'],'joule_unit_reading',qid,local)
        prompt_say=''.join(s['say'] for s in by_role['prompt'])
        for word in PROTECTED+LAWS:
            if word in q['question']:
                check(word in prompt_say,'prompt_protected_word',f'{qid}: {word}',local)
        count_word='二つ選べ' if q['requiredSelections']==2 else '一つ選べ'
        check(count_word in ask['text'],'selection_count',qid,local)
        check(ask['selection']==('all' if q['requiredSelections']>1 else 'one'),'selection_mode',qid,local)
        expected_direction='incorrect' if '誤っている' in q['question'] else 'correct' if '正しい' in q['question'] else 'other'
        check(ask['direction']==expected_direction,'ask_direction',qid,local)
        # titleやaskのsource_refで本文の欠落を隠せないよう、roleも限定する。
        coverage={s['source_ref'] for s in ss if s['role'] in ['prompt','condition','choice'] and s['say'].strip()}
        needed={'prompt'} | {f'choices[{i}]' for i in range(1,6)} | {f'conditions[{i}]' for i in range(len(d['original']['conditions']))}
        check(needed<=coverage,'source_ref_coverage',f'{qid}: missing {sorted(needed-coverage)}',local)
        labels=[s['choice_label'] for s in by_role['choice']]
        check(labels==['1','2','3','4','5'],'choice_order',qid,local)
        for s in by_role['choice']:
            check(s['source_ref']==f'choices[{s["choice_label"]}]' and s['say'].startswith(s['choice_label']+'番。') and len(s['say'].split('。',1)[1])>0,'choice_label',f'{qid}: {s["id"]}',local)
        correct=re.split('[,/]',q['officialAnswerNumber']); reveal=by_role['reveal'][0]
        check(reveal['choice_label']==','.join(correct),'answer_labels',qid,local)
        check(reveal['say'].startswith('正解は'),'reveal_text',qid,local)
        def spoken_label(x):
            return {'一':'1','二':'2','三':'3','四':'4','五':'5'}.get(x,x)
        revealed=[spoken_label(x) for x in re.findall(r'([1-5一二三四五])番',reveal['say'].split('。')[0])]
        check(revealed==correct,'spoken_answer',qid,local)
        if n==55:
            check(ask['selection']=='one' and 'いずれか' in reveal['say'],'alternative_answers',qid,local)
        else:
            check(len(correct)==q['requiredSelections'],'answer_count',qid,local)
        ex=d['explanations']
        check([e['choice_label'] for e in ex]==['1','2','3','4','5'],'explanation_coverage',qid,local)
        for e in ex:
            for key in ['choice_label','verdict','judgement_span','reason_mode','covered_by']:
                check(nonempty(e.get(key)),'explanation_required',f'{qid}: {e.get("choice_label")}/{key}',local)
            selected=e['choice_label'] in correct
            expected_verdict=('incorrect' if selected else 'correct') if expected_direction=='incorrect' else ('correct' if selected else 'incorrect')
            check(e['verdict']==expected_verdict,'verdict',f'{qid}: {e["choice_label"]}',local)
            check(e['reason_mode'] in ['detailed','brief','omitted_trivial'],'reason_mode',qid,local)
            check(e['covered_by'] in by_id and by_id[e['covered_by']]['role']=='reason','covered_by',qid,local)
            check(e['judgement_span'] in d['original']['choices'][int(e['choice_label'])-1]['text'],'judgement_span',qid,local)
            check('error_span' in e and (e['error_span'] is None if e['verdict']=='correct' else nonempty(e['error_span'])),'error_span',qid,local)
        roles=[s['role'] for s in ss];ri=roles.index('reveal');ai=roles.index('ask')
        check(max((i for i,r in enumerate(roles) if r=='choice'),default=len(roles))<ai<ri,'flow',qid,local)
        check(not any(r in ['reason','summary'] for r in roles[:ri]),'no_early_reason',qid,local)
        if q.get('hasImage'):
            check(len(by_role['figure_notice'])==1 and by_role['figure_notice'][0]['say']==NOTICE and bool(by_role['figure_overview']),'figure_narration',qid,local)
            check(ss[roles.index('title')+1]['role']=='figure_notice','figure_notice_position',qid,local)
            check(bool(d.get('figures')),'figures_required',qid,local)
            for fig in d['figures']:
                check(nonempty(fig.get('id')) and 'gist_note' in fig and fig['kind'] in ['diagram','table','formula'] and fig['audio_mode'] in ['full','overview'],'figure_schema',qid,local)
                if fig['kind'] in ['table','formula']:check(fig['audio_mode']=='full','table_full',qid,local)
            for s in by_role['figure_overview']:
                if len(s['say'])/5>45:warnings.append({'code':'long_figure','detail':qid})
        if n in [32,56]:check(bool(by_role['condition']) and any(f['kind']=='table' and f['audio_mode']=='full' for f in d['figures']),'table_full_coverage',qid,local)
        results.append({'question_id':qid,'status':'pass' if not local else 'fail','required_fields':'pass' if not local else 'see_errors','source_ref_coverage':sorted(coverage),'answer_official_label':q['officialAnswerNumber'],'title':{'text':title,'topic_characters':len(m[2]) if m else None,'status':'pass' if title_ok else 'fail'},'ask':{'characters':len(ask['text']),'limit':60},'errors':local})
    report={'unitId':manifest['unitId'],'checked_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),'status':'pass' if not errors else 'fail','source_revision':manifest['source_revision'],'source_blob':manifest['source_blob'],'source_revision_read':revision_used,'brief_revision':manifest['brief_revision'],'question_count':len(results),'figure_question_count':sum(bool(questions[q].get('hasImage')) for q in ids),'failure_count':len(errors),'warning_count':len(warnings),'checks':['required_fields','original_prompt_and_choices','source_urls','source_ref_coverage_with_roles','official_answer_and_spoken_labels','verdicts','raw_symbols_all_say','title_format_number_topic_max20_and_banned_words','ask_max60_and_protected_words_laws','choice_order','role_order','figure_notice_and_overview','table_full_mode','alternative_answer_q55'],'limitations':['静的検査。source_refの網羅は意味の完全な同一性を保証しない。','titleの名詞句性・答えの手がかりは、形式と禁止語の検査に加えて内容確認が必要。','別モデルによるF-1〜F-3査読、音声合成、query・ASR照合、音量・映像検査は未実施。'],'input_notes':['作業リポジトリの.gitが読み取り専用のため、/tmpの一時bareリポジトリでoriginのmainとops/video-script-briefをfetchした。','cloud-units.jsonのquestionIdsどおり98問。問15と問23を独自に追加しない。','問55の2/4/5は代替正答。選択数は一つのまま。'],'failures':errors,'warnings':warnings,'questions':results}
    (BASE/'check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({k:report[k] for k in ['status','question_count','figure_question_count','failure_count','warning_count']},ensure_ascii=False))
    for e in errors:print(e['code'],e['detail'])
    return bool(errors)

if __name__=='__main__':
    try:
        sys.exit(main())
    except (KeyError,TypeError,ValueError,subprocess.CalledProcessError) as exc:
        print('検査を完了できませんでした:',exc,file=sys.stderr)
        sys.exit(2)
