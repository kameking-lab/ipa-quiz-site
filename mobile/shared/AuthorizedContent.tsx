"use client";
import { billingHref } from "@/lib/billing/quiz-return";
import { PRACTICE_PAYWALL_VERSION } from "@/lib/billing/paywall";
import { reportPracticeLimit } from "@/lib/billing/guest-client";
import { SiteAnchor } from "@/components/navigation/SiteLink";
import Link from "@/components/navigation/IntentLink";
import { PracticeDailyLimit } from "@/components/quiz/PracticeTransition";
import { PracticeGateQuestion } from "@/components/quiz/QuestionPracticeGate";
import { recordExam } from "@/lib/me/records";
import { SignedOutOnly, useAccountStatus } from "@/components/account/AccountNavigation";
import { useCallback, useEffect, useState, lazy, Suspense, type ReactNode } from "react";
import { ExplanationAccess, type ExplanationDestinations } from "@/components/quiz/ExplanationContinuation";
import { finishExplanationContinuation } from "@/lib/analytics/explanation-continuation";
import type { PracticeAccess } from "@/lib/billing/practice-contract";
import { QuizPlayer } from "@/components/quiz/QuizPlayer";
import { ExamQuestionPlayer } from "@/components/exam-library/exam-question-player";
import type { Question } from "@/lib/questions/types";
import type { Material } from "./material-types";
import type { ExamQuestion } from "@/lib/exam-library-model";
import type { PaperQuestionIndex } from "./paper-index";
const MaterialReader=lazy(()=>import("../src/MaterialReader"));
interface Props {items:{id:string;title:string;exam?:string}[];allowFeedback?:boolean;paper?:string;paperIndex?:PaperQuestionIndex[];paperTitle?:string;material?:boolean;initialId?:string;initialView?:"question"|"summary";pdfUrl?:string;indexUrl?:string;explanationVideo?:ReactNode;explanationDestinations?:ExplanationDestinations}
export function AuthorizedContent(props: Props) {
  return props.paper ? <AuthorizedPaper key={props.paper} {...props} paper={props.paper}/> : <AuthorizedSingleContent {...props}/>;
}
function AuthorizedPaper({paper,paperIndex=[],paperTitle=paper,initialId,initialView,pdfUrl="",indexUrl="",allowFeedback}: Props & {paper:string}) {
  const resolveResults = useCallback(async (answers: {id:string;choice:number|null;proof?:string}[], signal:AbortSignal) => {
    const response = await fetch("/api/mobile/paper-results", {method:"POST",credentials:"same-origin",cache:"no-store",signal,
      headers:{"Content-Type":"application/json"},body:JSON.stringify({paper,answers})});
    const body = await response.json();
    if (!response.ok) throw new Error(body.error);
    return body.results as {id:string;choice:number|null;result:"correct"|"incorrect"|"unscored"}[];
  }, [paper]);
  const resolveQuestion = useCallback(async (id:string,signal:AbortSignal) => {
    if (!paperIndex.some(q=>q.id===id)) throw new Error("この試験紙にない問題です。");
    const response = await fetch("/api/billing/question", {method:"POST",credentials:"same-origin",cache:"no-store",signal,
      headers:{"Content-Type":"application/json","X-Kakomon-Paper":paper},body:JSON.stringify({id,shuffle:false})});
    const body = await response.json();
    if (!signal.aborted && (response.ok || body.error === "daily_limit"))
      reportPracticeLimit(body.access, response.ok ? "last_free_question" : "denied", id);
    if (!response.ok) throw new Error(body.error);
    return body.question as ExamQuestion;
  }, [paper,paperIndex]);
  return <main className="mx-auto max-w-4xl space-y-5 p-5"><h1>{paperTitle}</h1>
    <p>ウェブとアプリで共通の1日10問です。有料会員は無制限です。</p>
    <ExamQuestionPlayer allowFeedback={allowFeedback} examId={paper} examTitle={paperTitle} questions={[]} questionIndex={paperIndex} resolveQuestion={resolveQuestion} resolveResults={resolveResults}
      initialQuestionId={initialId} initialView={initialView} pdfUrl={pdfUrl} indexUrl={indexUrl}/>
  </main>;
}
function AuthorizedSingleContent({items,paper,material=false,initialId,explanationVideo,explanationDestinations,allowFeedback}:Props) {
  const [id,setId]=useState(items.some(i=>i.id===initialId)?initialId!:items[0]?.id??"");
  const [result, setResult] = useState<{ id: string; data: unknown; access: PracticeAccess | null } | { id: string; error: string } | null>(null);
  const [attempt, setAttempt] = useState(0);
  const active = result?.id === id ? result : null;
  const value = active && "data" in active ? active : null;
  const error = active && "error" in active ? active.error : "";
  const accountStatus = useAccountStatus(!!error);
  useEffect(() => {
    const refresh = () => setAttempt(n => n + 1);
    window.addEventListener("mobile:entitlement-changed", refresh);
    return () => window.removeEventListener("mobile:entitlement-changed", refresh);
  }, []);
  useEffect(()=>{
    const controller = new AbortController();
    // Keep the current offer mounted while rechecking the same denied item.
    setResult(previous => previous?.id === id && "error" in previous && previous.error === "daily_limit" ? previous : null);
    void fetch("/api/billing/question",{method:"POST",credentials:"same-origin",cache:"no-store",signal:controller.signal,
      headers:{"Content-Type":"application/json",...(paper?{"X-Kakomon-Paper":paper}:{}),...(material?{"X-Kakomon-Material":"1"}:{})},body:JSON.stringify({id,shuffle:false})
    }).then(async response => {
      const body = await response.json();
      if (controller.signal.aborted) return;
      if (response.ok || body.error === "daily_limit")
        reportPracticeLimit(body.access, response.ok ? "last_free_question" : "denied", id);
      if (!response.ok) throw new Error(body.error);
      setResult({ id, data: body.question, access: body.access ?? null });
    }).catch(e => {
      if (!controller.signal.aborted) setResult({ id, error: e instanceof Error ? e.message : "会員状態を確認できません。" });
    });
    return()=>controller.abort();
  },[id,paper,material,attempt]);
  useEffect(() => {
    if (error === "daily_limit") finishExplanationContinuation(id, false);
  }, [error, id]);
  const index=items.findIndex(i=>i.id===id),next=()=>{if(index+1<items.length)setId(items[index+1].id);};
  const current = value?.data;
  const retry = () => setAttempt(n => n + 1);
  const resumeHref = typeof location === "undefined" ? "/" : location.pathname + location.search;
  const limited = error === "daily_limit";
  const accountActions = <>
    <SignedOutOnly><SiteAnchor data-paywall-action="account_signin" href={`/auth/signin?callbackUrl=${encodeURIComponent(resumeHref)}`}>ログイン・本人確認</SiteAnchor></SignedOutOnly>
    <p><Link href={limited ? billingHref(resumeHref, PRACTICE_PAYWALL_VERSION) : "/billing"} data-keep-click-in-app="" data-paywall-action="membership">有料会員・購入復元</Link></p>
    <button type="button" data-paywall-action="access_recheck" onClick={retry}>再確認</button>
  </>;
  return <main className="mx-auto max-w-4xl space-y-5 p-5"><h1>問題・教材の演習</h1><p>ウェブとアプリで共通の1日10問です。有料会員は無制限です。</p>
    {items.length>1&&<label>問題を選択<select value={id} onChange={e=>setId(e.target.value)}>{items.map(i=><option key={i.id} value={i.id}>{i.title}</option>)}</select></label>}
    {limited ? <PracticeDailyLimit key={id} allowFeedback={allowFeedback} resumeHref={resumeHref} exam={items[index]?.exam ?? recordExam(id)} onUnlocked={retry}>
      <div className="space-y-2 text-sm text-muted-foreground">{accountActions}</div>
    </PracticeDailyLimit>
    : error ? <section role="alert" className="space-y-3">
      <p>{error === "sign_in_required" ? accountStatus === "unauthenticated" ? "無料枠を端末間で共有するためログインが必要です。" : "利用状態を確認できません。もう一度お試しください。" : error}</p>
      {accountActions}
    </section> : !current?<p role="status">利用枠を確認しています…</p>:<PracticeGateQuestion.Provider value={id}>
      {material ? <Suspense fallback={<p>教材を準備しています…</p>}>
        <MaterialReader key={id} material={current as Material}/>
      </Suspense> : <>
        <ExplanationAccess.Provider value={value?.access ?? null}>
          <QuizPlayer key={id} question={current as Question} index={0} total={1} mode="year" exam={(current as Question).exam} backHref="/" onNext={next} explanationDestinations={explanationDestinations} />
        </ExplanationAccess.Provider>
        {explanationVideo}
      </>}
    </PracticeGateQuestion.Provider>}
    {items.length>1&&<nav className="flex gap-4"><button disabled={index<=0} onClick={()=>setId(items[index-1].id)}>前の問題</button><button disabled={index+1>=items.length} onClick={next}>次の問題</button></nav>}
  </main>;
}
