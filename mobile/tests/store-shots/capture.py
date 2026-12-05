"""Drive ordinary web controls inside the Simulator's real Capacitor web view."""
import json
import os
from pathlib import Path
import subprocess
import sys
import time
from urllib.request import Request, urlopen
from urllib.error import HTTPError

UDID, SLUG = sys.argv[1:]
OUT = Path(os.environ["SHOTS_OUT"])
ORIGIN = "https://www.kakomon-ai.jp"
OUT.mkdir(parents=True, exist_ok=True)

def driver(method, endpoint, data=None):
    body = None if data is None else json.dumps(data).encode()
    req = Request("http://127.0.0.1:4723"+endpoint,data=body,method=method,
                  headers={"Content-Type":"application/json"})
    try:
        with urlopen(req, timeout=240) as response:
            return json.load(response)["value"]
    except HTTPError as error:
        message = json.loads(error.read())["value"]["message"]
        raise RuntimeError(message[:1200]) from error

def until(fn, label, timeout=90):
    start=time.monotonic()
    while time.monotonic()-start < timeout:
        result=fn()
        if result:
            return result
        time.sleep(1)
    raise TimeoutError(label)

def simshot(name):
    subprocess.run(["xcrun","simctl","io",UDID,"screenshot","--type=png",str(OUT/f"{name}-{SLUG}.png")],check=True)

def js(code):
    return driver("POST",session+"/execute/sync",{"script":code,"args":[]})

def go(path):
    if path.split("?")[0] not in ["/","/ap","/search","/fp2","/ip","/q/ip/2026-cbt/am/q2","/fe"]:
        raise ValueError(path)
    driver("POST",session+"/url",{"url":ORIGIN+path})
    until(lambda:js("return location.origin==='https://www.kakomon-ai.jp' && document.readyState==='complete'"),path)
    time.sleep(2)

def element(selector,contains="",index=0):
    return ("[...document.querySelectorAll("+json.dumps(selector)+")].filter(e=>e.getBoundingClientRect().height>0 && !e.disabled && e.textContent.includes("+json.dumps(contains)+"))["+str(index)+"]")

def action(selector,contains="",index=0,click=False,align="center"):
    target=element(selector,contains,index)
    until(lambda:js("return Boolean("+target+")"),selector+" "+contains)
    js("const e="+target+"; e.scrollIntoView({block:"+json.dumps(align)+",behavior:'instant'});")
    if click:
        js("("+target+").click()")
    time.sleep(1)

def capture(name):
    time.sleep(2)
    if js("return document.title.includes('Checkpoint') || document.body.innerText.includes('Vercel Security Checkpoint')"):
        raise RuntimeError("Vercel Security Checkpoint")
    print(name,js("return location.pathname"),flush=True)
    simshot(name)

def search():
    go("/search")
    action("input[aria-label='資格名・略称で検索']")
    action("#home-directory-title")
    js("window.scrollTo({top:0,behavior:'instant'})")
    capture("04-qualifications")

def free():
    go("/ap")
    action("a","まず10問")
    capture("02-free")

def answer():
    go("/q/ip/2026-cbt/am/q2")
    action("[role=radio]",index=1,click=True)
    action("[aria-label='採点結果'][data-outcome=incorrect]",align="start")
    until(lambda:js("return !!document.querySelector('#explanation')"),"explanation")
    js("window.scrollBy(0,-75)")
    capture("03-explanation")

def plan():
    from datetime import date,timedelta
    day=(date.today()+timedelta(days=90)).isoformat()
    go("/fe?examDate="+day+"&utm_source=tsugino")
    action("button","この日で学習計画を作る",click=True)
    action("button","この計画で始める",click=True)
    go("/")
    action("[data-pace-view=planned]")
    action("[data-event-panel=progress]",align="center")
    capture("05-plan-review")

def listening():
    go("/fp2")
    action("button","聞き流し",click=True)
    action("dialog button[aria-label=再生]",click=True)
    until(lambda:js("return !!document.querySelector('dialog button[aria-label=一時停止]')"),"real playback")
    action("dialog button","次の問題",click=True)
    until(lambda:js("return document.querySelector('dialog h3')?.textContent.includes('問')"),"chapter")
    capture("01-listening")

caps={"platformName":"iOS","appium:automationName":"XCUITest","appium:udid":UDID,
      "appium:bundleId":"jp.kakomon-ai.app","appium:noReset":True,"appium:language":"ja",
      "appium:locale":"ja_JP","appium:newCommandTimeout":180,"appium:showXcodeLog":False}
session="/session/"+driver("POST","/session",{"capabilities":{"alwaysMatch":caps}})["sessionId"]
failures=[]
try:
    context=until(lambda:next((v for v in driver("GET",session+"/contexts") if v.startswith("WEBVIEW")),None),"Capacitor webview")
    driver("POST",session+"/context",{"name":context})
    for scene in (search,free,answer,plan,listening):
        if scene == listening and os.environ.get("CAPTURE_AUDIO") != "yes":
            print("listening: waiting for public catalog",flush=True)
            continue
        try:
            scene()
        except Exception as error:
            failures.append(scene.__name__)
            print(scene.__name__,str(error),flush=True)
            simshot("diagnostic-"+scene.__name__)
            try:
                print(js("return document.body.innerText.slice(0,1600)"),flush=True)
            except Exception:
                pass
finally:
    driver("DELETE",session)
if failures:
    raise SystemExit("Incomplete scenes: "+", ".join(failures))
