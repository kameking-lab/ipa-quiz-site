"""Stop contacting production on the first checkpoint. Only inspect public data."""
import json
import os
import time
from urllib.error import HTTPError
from urllib.request import Request, urlopen

blocked, audio = False, False
for path in ["/api/mobile/listening?exam=fp2","/search","/ap","/q/ip/2026-cbt/am/q2","/fe","/fp2"]:
    req=Request("https://www.kakomon-ai.jp"+path,headers={"User-Agent":"Mozilla/5.0"})
    try:
        with urlopen(req,timeout=30) as res:
            status, body=res.status,res.read()
    except HTTPError as exc:
        status,body=exc.code,exc.read()
    blocked=status in (403,429) or b"Vercel Security Checkpoint" in body
    print(path,status,"protected" if blocked else "",flush=True)
    if blocked:
        break
    if status != 200:
        raise RuntimeError(f"{path}: {status}")
    if path.startswith("/api/"):
        audio=bool(json.loads(body)["episodes"])
    time.sleep(1.1)
with open(os.environ["GITHUB_OUTPUT"],"a") as f:
    print("blocked="+("yes" if blocked else "no"),file=f)
    print("audio="+("yes" if audio else "no"),file=f)
