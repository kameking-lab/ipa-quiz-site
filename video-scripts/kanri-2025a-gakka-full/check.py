#!/usr/bin/env python3
"""Check this unit only. Python stdlib + Node; no dependencies/build/Git writes.

python video-scripts/kanri-2025a-gakka-full/check.py [--git-dir FETCHED_REPO.git]
The optional Git directory must contain the manifest's pinned main and brief SHAs.
If a workspace snapshot lacks the pinned source tree, origin/main is accepted
only when every source file has exactly the pinned Git blob ID. This is reported.
Empty conditions, transform_codes, null inapplicable refs/labels/error spans are valid.
This validates script text, not synthesized audio or legal interpretations.
"""
import argparse, collections, datetime, hashlib, json, pathlib, re, subprocess, unicodedata
UNIT=pathlib.Path(__file__).resolve().parent
ROOT=UNIT.parents[1]
ROLES=set('title figure_notice prompt condition figure_overview choice ask reveal reason summary recap opening_note cta'.split())
CODES=set('format label number_unit formula figure oral_reference oral_syntax'.split())
RAW=re.compile(r'[⇒→←↔≦≧≤≥<>Ωω①-⑳㉑-㉟㊱-㊿○×~〜～％%㎡²³_=/\\+*\[\]{}()（）「」『』:：]|[A-Za-z０-９0-9]')
PROTECTED=re.compile(r'不適切|適切|誤っている|正しい|できない|できる|しなければならない|してはならない|以上|超える|未満|以下|以前|以後|のみ|限り|必ず|原則|例外|除く|ただし|全て|いずれか|少なくとも')
LAWS=re.compile(r'民法|消費税法|消防法|建築基準法|区分所有法|個人情報保護法|マンション管理適正化法|賃貸住宅管理業法|宅建業法|借地借家法')
FORBIDDEN=re.compile(r'区別する|比較する|読む|考える|選ぶ|選べ|当てはま|選択する|確認する|判断する|求める|正解|正しい|誤っている|適切|不適切|できる|できない|以上|以下|必要|不要|義務なし|免除|善管注意不要')
POLARITY=re.compile(r'最も不適切|最も適切|不適切|適切|誤っている|正しい|求められない')

def jp(n):
 n=int(n)
 if n==0:return '零'
 if n>=10000:return jp(n//10000)+'万'+(jp(n%10000) if n%10000 else '')
 s=''
 for v,k in [(1000,'千'),(100,'百'),(10,'十')]:
  d,n=divmod(n,v)
  if d:s+=('' if d==1 else '零一二三四五六七八九'[d])+k
 return s+('零一二三四五六七八九'[n] if n else '')

def oral(raw):
 s=unicodedata.normalize('NFKC',raw)
 s=re.sub(r'(?<=\d),(?=\d{3})','',s)
 s=s.replace('0.5回/時','一時間当たり零点五回').replace('5~10cm','五センチメートルから十センチメートル').replace('5～10cm','五センチメートルから十センチメートル')
 s=re.sub(r'\(\s*([AB])\s*\)',lambda m:'空欄'+{'A':'エー','B':'ビー'}[m[1]],s)
 s=s.replace('空欄エー空欄ビー','空欄エーと空欄ビー').replace('空欄エーひび割れ','空欄エー、ひび割れ').replace('空欄ビーや耐久性','空欄ビー、や耐久性')
 s=re.sub(r'\b([AB]):',lambda m:'空欄'+{'A':'エー','B':'ビー'}[m[1]]+'は、',s)
 for a,b in [('WEB','ウェブ'),('JAMS','ジャムス'),('cm','センチメートル'),('mm','ミリメートル'),('m²','平方メートル'),('m2','平方メートル'),('㎡','平方メートル'),('A','エー'),('B','ビー'),('C','シー'),('D','ディー'),('×','かける'),('・','、'),('／','。'),('/', '。'),('：','、'),(':','、')]:s=s.replace(a,b)
 s=re.sub(r'(\d+)\.(\d+)',lambda m:jp(m[1])+'点'+''.join('零一二三四五六七八九'[int(c)] for c in m[2]),s)
 s=re.sub(r'\d+',lambda m:jp(m[0]),s)
 # Keep the original left and right operands, and state the relation in that order.
 s=re.sub(r'([^、。\n]+)≦([^、。\n]+)',r'\1は、\2以下',s)
 s=re.sub(r'([^、。\n]+)≧([^、。\n]+)',r'\1は、\2以上',s)
 s=s.replace('%','パーセント')
 for a in '()（）':s=s.replace(a,'、')
 for a in '「」『』':s=s.replace(a,'')
 s=re.sub(r'\n([アイウエ])\s+',r'。記述\1。',s)
 s=re.sub(r'[\s\n]+','',s)
 s=re.sub('、+','、',s);s=s.replace('、。','。').replace('。、','。');s=re.sub('。+','。',s)
 return s.strip('、')

def read(p):return json.loads(p.read_text())
def run(git_dir=None):
 args=['git','-C',str(ROOT)] if not git_dir else ['git','--git-dir='+str(pathlib.Path(git_dir).resolve())]
 def git(*a):return subprocess.check_output(args+list(a),text=True)
 m=read(UNIT/'manifest.json'); rev=m['source_revision']; sources=[];blob_checks=[]
 def blobs_at(candidate):
  return [subprocess.run(args+['rev-parse','--verify',candidate+':'+f],capture_output=True,text=True) for f in m['source_files']]
 source_read_revision=rev
 pinned=blobs_at(rev)
 if not all(r.returncode==0 and r.stdout.strip()==oid for r,oid in zip(pinned,m['source_files'].values())):
  equivalent=blobs_at('origin/main')
  if not all(r.returncode==0 and r.stdout.strip()==oid for r,oid in zip(equivalent,m['source_files'].values())):
   raise RuntimeError('Pinned source tree unavailable or changed; pass --git-dir with the fetched reference repository.')
  source_read_revision=git('rev-parse','origin/main').strip()
 for f,oid in m['source_files'].items():
  s=git('show',source_read_revision+':'+f);blob_checks.append({'path':f,'pass':git('rev-parse',source_read_revision+':'+f).strip()==oid})
  s=re.sub(r'^import .*;\s*$','',s,flags=re.M)
  if f.endswith('/index.ts'):s=s.split('const KANRI_2023_QUESTIONS')[0]
  s=s.replace('export const ','const ');s=re.sub(r': Question\[\]','',s)
  names=re.findall(r'const (KANRI_\w+)\s*=',s)
  sources.append(s+'\n;['+','.join(names)+'].flat()')
 js='const vm=require("vm"),fs=require("fs");console.log(JSON.stringify(JSON.parse(fs.readFileSync(0,"utf8")).flatMap(s=>vm.runInNewContext(s)).filter(q=>q.year===2025)));'
 qs=json.loads(subprocess.check_output(['node','-e',js],input=json.dumps(sources),text=True));byid={q['id']:q for q in qs}
 brief=json.loads(git('show',m['brief_revision']+':ops/video/cloud-units.json'))
 unit=next(u for u in brief[m['channel']] if u['unitId']==m['unitId'])
 rows=[]
 for ix,qid in enumerate(m['questionIds']):
  try:
   q=byid[qid];p=UNIT/'reading'/(qid+'.json');d=read(p);checks={};errors=[]
   def test(k,ok):checks[k]=bool(ok)
   test('required_fields',all(d.get(k) for k in ['question_id','source_revision','source','original','ask','segments','explanations']))
   o=d['original'];ss=d['segments'];a=d['ask'];label=str(q['officialAnswerNumber']);mapping=dict(zip(q['choices'],map(str,range(1,5))))
   nonempty=lambda obj,keys:all(isinstance(obj.get(k),str) and obj[k].strip() for k in keys)
   test('required_nested_fields',nonempty(d['source'],['paper_url','answer_url','law_reference_date']) and nonempty(o,['prompt','answer_official_label']) and isinstance(o.get('conditions'),list) and all(isinstance(c,str) and c.strip() for c in o['conditions']) and bool(o['choices']) and all(nonempty(c,['label_official','text']) for c in o['choices']) and nonempty(a,['text','direction','selection']))
   test('source_identity',d['question_id']==qid and d['source_revision']==rev and d['source']['paper_url']==q['sourcePdfUrl'] and d['source']['answer_url']==q['sourceAnswerUrl'] and d['source']['law_reference_date']==q['lawReferenceDate'])
   test('original_exact',o['prompt']==q['question'] and o['conditions']==[] and o['choices']==[{'label_official':str(i),'text':v} for i,v in enumerate(q['choices'].values(),1)])
   test('answer_matches_data',o['answer_official_label']==label==mapping[q['answer']] and d['label_mapping']['choices']==mapping)
   refs=['prompt']+['conditions['+str(i)+']' for i in range(len(o['conditions']))]+['choices['+str(i)+']' for i in range(1,5)]
   test('source_ref_coverage',all(any(s['source_ref']==r and s['say'] for s in ss) for r in refs))
   test('all_segment_fields',all(all(k in s for k in ['id','role','source_ref','say','transform_codes','choice_label']) and s['id'] and s['say'].strip() and s['role'] in ROLES and set(s['transform_codes'])<=CODES for s in ss))
   test('unique_ids',len({s['id'] for s in ss})==len(ss))
   test('full_prompt_read',all(s['say']==oral(q['question']) and s['source_text']==q['question'] for s in ss if s['role']=='prompt') and len([s for s in ss if s['role']=='prompt'])==1)
   cs=[s for s in ss if s['role']=='choice'];test('all_choices_read_in_order',len(cs)==4 and all(s['choice_label']==str(i) and s['source_ref']=='choices['+str(i)+']' and s['source_text']==v and s['say']==jp(i)+'番。'+oral(v) for i,(s,v) in enumerate(zip(cs,q['choices'].values()),1)))
   test('protected_words_preserved',all(collections.Counter(PROTECTED.findall(s['source_text']))<=collections.Counter(PROTECTED.findall(s['say'])) for s in ss if s['role'] in ['prompt','choice']))
   raw=[{'segment':s['id'],'matches':RAW.findall(s['say'])} for s in ss if RAW.search(s['say'])];test('no_raw_symbols',not raw)
   ts=[s for s in ss if s['role']=='title'];match=re.fullmatch('問'+jp(q['qNumber'])+r'。([^。]+)。',ts[0]['say']) if len(ts)==1 else None
   topic=match[1] if match else ''
   test('title_format',bool(match));test('title_topic_at_most_20',bool(topic) and len(topic)<=20);test('title_no_forbidden_words',bool(topic) and not FORBIDDEN.search(topic));test('title_editorial_topic',topic==d['title_topic'])
   asks=[s for s in ss if s['role']=='ask'];test('ask_text_at_most_60',bool(a['text']) and len(a['text'])<=60);test('ask_say_at_most_60',len(asks)==1 and 0<len(asks[0]['say'])<=60 and asks[0]['say']==a['text'])
   head=q['question'].split('\n')[0];polarity=POLARITY.findall(head)
   test('ask_polarity_preserved',not polarity or POLARITY.findall(a['text'])==[polarity[-1]]);test('ask_law_names_preserved',set(LAWS.findall(head))<=set(LAWS.findall(a['text'])))
   direction='incorrect' if re.search('不適切|誤っている',head) else ('other' if q['qNumber'] in [1,16,26] else 'correct')
   test('ask_direction_selection',a['direction']==direction and a['selection']==('count' if 'いくつ' in head else 'one'))
   roles=[s['role'] for s in ss];test('role_order',roles.index('title')<roles.index('prompt')<roles.index('choice')<roles.index('ask')<roles.index('reveal')<roles.index('reason')<roles.index('summary') and max(i for i,r in enumerate(roles) if r=='choice')<roles.index('ask'))
   reveal=[s for s in ss if s['role']=='reveal'];test('reveal_label',len(reveal)==1 and reveal[0]['choice_label']==label and reveal[0]['say'].startswith('正解は'+jp(label)+'番。'))
   explanations=d['explanations'];test('all_choice_judgements',len(explanations)==4 and [e['choice_label'] for e in explanations]==list('1234') and all(e['judgement_span'] and e['reason_mode'] in ['detailed','brief','omitted_trivial'] and e['covered_by'] in [s['id'] for s in ss if s['role']=='reason'] and e['selected']==(e['choice_label']==label) for e in explanations))
   test('required_explanation_fields',all(nonempty(e,['choice_label','verdict','judgement_span','reason_mode','covered_by']) and 'error_span' in e and (e['error_span'] is None or bool(e['error_span'].strip())) for e in explanations))
   group=d.get('answer_form') in ['count','combination','calculation']
   test('verdict_consistency',all(e['verdict']==(('correct' if e['selected'] else 'incorrect') if group or direction=='other' else ('incorrect' if e['selected'] else 'correct') if direction=='incorrect' else ('correct' if e['selected'] else 'incorrect')) for e in explanations))
   test('no_screen_only_reference',not any(re.search('この図|ここを見|こちらの|下の表|赤いところ',s['say']) for s in ss))
   diagram=[f for f in d.get('figures',[]) if f['kind']=='diagram'];test('figure_notice_and_overview',not diagram or ('figure_notice' in roles and 'figure_overview' in roles and any(s['role']=='figure_notice' and s['say']=='次は図の問題です。画面を見られる方は図をご覧ください。' for s in ss)))
   test('evidence_present',bool(d.get('evidence')) and all(e['claim'] and e['source'] for e in d['evidence']))
   test('opening_cta_placement',('opening_note' in roles)==(ix==0) and ('cta' in roles)==(ix==len(m['questionIds'])-1))
   rows.append({'question_id':qid,'pass':all(checks.values()),'checks':checks,'title_topic':topic,'title_topic_characters':len(topic),'ask_text_characters':len(a['text']),'ask_say_characters':[len(s['say']) for s in asks],'raw_symbol_matches':raw,'failures':[k for k,v in checks.items() if not v],'sha256':hashlib.sha256(p.read_bytes()).hexdigest()})
  except (KeyError, TypeError, ValueError, AttributeError, IndexError, StopIteration, OSError) as exc:
   rows.append({'question_id':qid,'pass':False,'checks':{'readable_and_complete':False},'failures':['readable_and_complete'],'detail':str(exc)})
 global_checks={'unit_matches_brief':m['questionIds']==unit['questionIds'] and m['channel']==unit['channelHandle'],'source_files_match_git':all(x['pass'] for x in blob_checks),'exact_reading_file_set':set(p.stem for p in (UNIT/'reading').glob('*.json'))==set(m['questionIds']),'all_questions_present':set(m['questionIds'])<=set(byid),'created_at_present':bool(datetime.datetime.fromisoformat(m['created_at'])), 'manifest_fields_present':all(m.get(k) for k in ['unitId','channel','questionIds','created_at','source_revision'])}
 report={'unitId':m['unitId'],'channel':m['channel'],'checked_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),'source_revision':rev,'source_read_revision':source_read_revision,'source_tree_equivalent':source_read_revision!=rev,'brief_revision':m['brief_revision'],'scope':'static_script_only','global_checks':global_checks,'source_blob_checks':blob_checks,'question_count':len(rows),'passed_questions':sum(r['pass'] for r in rows),'failed_questions':sum(not r['pass'] for r in rows),'pass':all(global_checks.values()) and all(r['pass'] for r in rows),'warnings':m['production_notes'],'limitations':['音声合成、ASR、無音、間、音量、画面は今回の対象外。','題名のヒント性・名詞句としての自然さ、解説の事実・分量は文章点検を併用。禁止語と字数は全問を機械検査。'],'results':rows}
 (UNIT/'check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
 print(json.dumps({k:report[k] for k in ['question_count','passed_questions','failed_questions','pass']},ensure_ascii=False))
 for r in rows:
  if not r['pass']:print(r['question_id'],r['failures'])
 return report['pass']
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--git-dir');a=p.parse_args();raise SystemExit(0 if run(a.git_dir) else 1)
