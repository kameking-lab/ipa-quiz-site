#!/usr/bin/env python3
"""この作業だけの Codex 消費を session ログから集計する。
使い方: meter.py [--since 2026-12-16] [--grep 頻出度]      集計
        meter.py --tidy [--age 20]                          終わった session を台帳(meter-ledger.tsv)に1行で残して本体を消す
台帳の列: ファイル名, 開始時刻, モデル, 課題の1行目, 非キャッシュ入力, キャッシュ入力, 出力, クレジット換算, 残高(最初), 残高(最後)"""
import json,glob,os,sys,argparse,re,gzip,time
LEDGER=os.path.join(os.path.dirname(os.path.abspath(__file__)),'meter-ledger.tsv')
R={'gpt-6.2-sol':(50,2.5,250),'gpt-6.3-astra':(200,10,1000)}  # 100万トークンあたりのクレジット（公開の料金表。1クレジット=0.04ドル）
def parse(f):
    meta=None;title='';model='';last=None;bal=[]
    for line in (gzip.open(f,'rt',errors='ignore') if f.endswith('.gz') else open(f,errors='ignore')):
        try:d=json.loads(line)
        except:continue
        t=d.get('type');p=d.get('payload') or {}
        if t=='session_meta':meta=p
        elif t=='turn_context' and not model:model=p.get('model','')
        elif t=='response_item' and not title and p.get('role')=='user':
            for c in p.get('content',[]):
                tx=c.get('text','')
                m=re.search(r'^# (頻出度[^\n]*|#[^\n]*)$',tx,re.M)
                if m and 'AGENTS' not in m.group(1):title=m.group(1);break
        elif t=='event_msg' and p.get('type')=='token_count':
            info=p.get('info') or {}
            if info.get('total_token_usage'):last=info['total_token_usage']
            cr=(p.get('rate_limits') or {}).get('credits') or {}
            if cr.get('balance'):bal.append(float(cr['balance']))
    if not last:return None
    unc=last['input_tokens']-last.get('cached_input_tokens',0);cac=last.get('cached_input_tokens',0);out=last['output_tokens']
    r=R.get(model,R['gpt-6.2-sol']);eff=round((unc*r[0]+cac*r[1]+out*r[2])/1e6,1)
    return [os.path.basename(f),meta['timestamp'][:16] if meta else '',model,title[:60].replace('\t',' '),unc,cac,out,eff,bal[0] if bal else '',bal[-1] if bal else '']
ap=argparse.ArgumentParser();ap.add_argument('--since',default='2026-12-16');ap.add_argument('--grep',default='頻出度');ap.add_argument('--tidy',action='store_true');ap.add_argument('--age',type=float,default=20);a=ap.parse_args()
files=sorted(glob.glob(os.path.expanduser('~/.codex/sessions/*/*/*/*.jsonl'))+glob.glob(os.path.expanduser('~/.codex/sessions/*/*/*/*.jsonl.gz')))
if a.tidy:
    done={l.split('\t')[0] for l in open(LEDGER)} if os.path.exists(LEDGER) else set()
    n=0
    with open(LEDGER,'a') as L:
        for f in files:
            if time.time()-os.path.getmtime(f)<a.age*60:continue
            if os.path.basename(f) not in done:
                r=parse(f)
                if r is None:r=[os.path.basename(f),'','','',0,0,0,0,'','']
                L.write('\t'.join(map(str,r))+'\n');L.flush()
            os.remove(f);n+=1
    print('tidied',n);sys.exit()
rows=[]
if os.path.exists(LEDGER):
    for l in open(LEDGER):
        r=l.rstrip('\n').split('\t')
        if len(r)==10:rows.append(r[:4]+[int(r[4]),int(r[5]),int(r[6]),float(r[7])]+r[8:])
seen={r[0] for r in rows}
for f in files:
    if os.path.basename(f) in seen:continue
    if os.path.basename(f).split('rollout-')[-1][:10]<a.since:continue
    r=parse(f)
    if r:rows.append(r)
rows=[r for r in rows if r[1][:10]>=a.since and a.grep in r[3]]
for r in rows:print('\t'.join(map(str,r[1:])))
tot=[sum(r[i] for r in rows) for i in (4,5,6,7)]
print('合計\t\t\t%d\t%d\t%d\t%.1f'%tuple(tot))
