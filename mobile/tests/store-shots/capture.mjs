// Operate the normal Debug app's inspectable WKWebView on the named Simulator.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { getSimulator } from 'appium-ios-simulator';
import { createRemoteDebugger } from 'appium-remote-debugger';

const [udid, slug] = process.argv.slice(2);
const origin = 'https://www.kakomon-ai.jp';
const bundleId = 'jp.kakomon-ai.app';
const device = await getSimulator(udid);
const socketPath = await device.getWebInspectorSocket();
if (!socketPath) throw Error('Missing simulator Web Inspector socket');
const web = createRemoteDebugger({ bundleId, additionalBundleIds:['process-App'], socketPath, platformVersion:'26.2', isSafari:false,
  includeSafari:false, pageLoadMs:25000, pageLoadStrategy:'eager' }, false);

async function waitFor(check, description, ms=55000) {
  const end = Date.now()+ms;
  let error;
  while (Date.now()<end) {
    try {
      const result=await check();
      if (result) return result;
    } catch (e) { error=e; }
    await delay(1000);
  }
  throw Error(description+(error ? ' ('+error.message+')' : ''));
}

// The inspector client accepts structured results across iOS runtime versions.
async function evaluate(expression, options) {
  const result=await web.execute(`JSON.stringify({sceneValue:(${expression}) ?? null})`,undefined,options);
  const record=typeof result==='string' ? JSON.parse(result) : result;
  return record.sceneValue;
}

async function go(path) {
  console.log('Open',path);
  const url=new URL(path,origin);
  await web.navToUrl(url.href);
  await waitFor(()=>evaluate(`location.origin===${JSON.stringify(origin)} && location.pathname===${JSON.stringify(url.pathname)} && document.readyState!=='loading'`),path);
  await delay(1800);
}

function target(selector,text,index) {
  return `[...document.querySelectorAll(${JSON.stringify(selector)})].filter(e=>e.getBoundingClientRect().height>0 && !e.disabled && e.textContent.includes(${JSON.stringify(text)}))[${index}]`;
}

async function act(selector,{text='',index=0,click=false,align='center'}={}) {
  const expr=target(selector,text,index);
  await waitFor(()=>evaluate('Boolean('+expr+')'),selector+' '+text);
  await evaluate(`(${expr}).scrollIntoView({block:${JSON.stringify(align)},behavior:'instant'})`);
  if (click) await evaluate(`(${expr}).click()`,{emulateUserGesture:true});
  await delay(900);
}

function snap(scene) {
  execFileSync('xcrun',['simctl','io',udid,'screenshot','--type=png',join(process.env.SHOTS_OUT,`${scene}-${slug}.png`)],{stdio:'inherit'});
}

async function capture(scene) {
  await delay(1700);
  const state=await evaluate("({path:location.pathname, native:window.Capacitor?.getPlatform(), title:document.title})");
  console.log(scene, state);
  if (state.native!=='ios' || /checkpoint/i.test(state.title)) throw Error('Expected ordinary iOS app screen');
  snap(scene);
}

async function search() {
  await go('/search');
  await act("input[aria-label='資格名・略称で検索']");
  await act('#home-directory-title');
  await evaluate("window.scrollTo({top:0,behavior:'instant'})");
  await capture('04-qualifications');
}

async function free() {
  await go('/ap');
  await act('a',{text:'まず10問'});
  await evaluate("window.scrollTo({top:0,behavior:'instant'})");
  await capture('02-free');
}

async function answer() {
  await go('/q/ip/2026-cbt/am/q2');
  await act('[role=radio]',{index:3,click:true});
  await act("[aria-label='採点結果'][data-outcome=incorrect]",{align:'start'});
  await waitFor(()=>evaluate("Boolean(document.querySelector('#explanation'))"),'explanation');
  await evaluate("window.scrollBy(0,document.querySelector('[data-state=wrong][aria-checked=true]').getBoundingClientRect().top-100)");
  await waitFor(()=>evaluate(`['[data-state=wrong][aria-checked=true]', '[aria-label="採点結果"]', '#explanation h2'].every(s=>{
    const r=document.querySelector(s)?.getBoundingClientRect();
    return r && r.top>=0 && r.bottom<innerHeight*0.84;
  })`),'Selected answer, result and explanation visible together');
  await capture('03-explanation');
}

async function plan() {
  const day=new Date(Date.now()+90*86400000).toISOString().slice(0,10);
  await go('/fe?examDate='+day+'&utm_source=tsugino');
  await act('button',{text:'この日で学習計画を作る',click:true});
  await act('button',{text:'この計画で始める',click:true});
  await go('/');
  await act('[data-pace-view=planned]');
  await act('[data-event-panel=progress]');
  await capture('05-plan-review');
}

async function listening() {
  await go('/fp2');
  await act('button',{text:'聞き流し',click:true});
  await act("dialog button[aria-label=再生]",{click:true});
  await act("dialog button[aria-label=一時停止]");
  await act('dialog button',{text:'次の問題',click:true});
  await waitFor(()=>evaluate("document.querySelector('dialog h3')?.textContent.includes('問')"),'playing chapter');
  await capture('01-listening');
}

const failures=[];
try {
  await web.connect();
  const page=await waitFor(async()=>{
    const pages=await web.selectApp(null,2,true);
    return pages.find(p=>p.url?.startsWith(origin+'/') && p.id.split('.')[0]===process.env.STORE_APP_PID);
  },'Production page in the normal Capacitor app',100000);
  const [pid,id]=page.id.split('.');
  await web.selectPage(pid,Number(id),true);
  for (const task of [search,free,answer,plan,...(process.env.CAPTURE_AUDIO==='yes' ? [listening] : [])]) {
    try { await task(); }
    catch (error) {
      failures.push(task.name);
      console.error(task.name,error.message);
      snap('diagnostic-'+task.name);
      console.log(await evaluate('document.body.innerText.slice(0,2000)').catch(()=>null));
    }
  }
} catch (error) {
  snap('diagnostic-startup');
  throw error;
} finally {
  await web.disconnect();
}
if (failures.length) throw Error('Incomplete scenes: '+failures.join(', '));
