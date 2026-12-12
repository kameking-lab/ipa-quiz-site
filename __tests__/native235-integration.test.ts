import { ALL_QUIZ_EXAM_CODES } from "@/lib/exam-config";
import { integrationOracle, runtimeFingerprint } from './fixtures/native-integration-oracle';
import { restoreNichimuSourceUrls } from './fixtures/nichimu-archive';
import { checkedPreviousExplanation } from './fixtures/updated-explanations';
import { describe,it,expect } from 'vitest';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { AMATEUR1_QUESTIONS } from '@/data/questions/amateur1';
import { MARITIME_SPECIAL1_QUESTIONS as sea } from '@/data/questions/maritime-special1';
import { AVIATION_COMM_QUESTIONS as avi } from '@/data/questions/aviation-comm';
import { getAllQuestions,getQuestionById } from '@/lib/questions/load';
import { getIndexableQuestions,getSitemapQuestions } from '@/lib/seo/sitemap-pagination';
import { getPoolIds,getExplicitPoolIds } from '@/lib/questions/pool-server';
import { QUESTIONS_BY_EXAM } from '@/data/questions';
import { getQuestionsForExam,getRegisteredExamCodes } from '@/lib/questions/get-questions';
import { isPracticeReadyQuestion,shuffleChoices } from '@/lib/questions/filter';
import { gradeNativeB } from '@/lib/questions/native-b';
import { questionPagePath,findQuestionByRoute } from '@/lib/seo/question-url';
import { getQuestionsByExamStrict,groupByYearSeason } from '@/lib/seo/exam-meta';
import { choiceDisplayLabel,usesNumberedChoices } from '@/lib/questions/display';
import { getHomeDirectory } from '@/lib/home/home-directory';
import { ALL_EXAM_CODES } from '@/lib/exam-config';
import { getQualificationByExamCode } from '@/lib/qualifications/catalog';
import { GET as nextGET } from '@/app/api/questions/next/route';
import { GET as searchGET } from '@/app/api/search/questions/route';
import { POST as duePOST } from '@/app/api/review/due/route';
const reviewedA19='radio21-amateur1-2026-05-kogaku-q19';
const am = AMATEUR1_QUESTIONS.filter(q => q.year === 2026 && (q.season === 'may' || q.season === 'august'));
const cases=[{exam:'amateur1',qs:am,stored:120,ready:120,periodCounts:[60,60]},{exam:'maritime-special1',qs:sea,stored:53,ready:53,periodCounts:[24,29]}] as const;
describe('248-ready separated candidate integration',()=>{
 it('keeps 248 stored originals ready with the combined registered exam codes',()=>{const all=[...avi,...am,...sea];expect(all).toHaveLength(248);expect(new Set(all.map(q=>q.id)).size).toBe(248);expect(all.filter(isPracticeReadyQuestion)).toHaveLength(248);expect(new Set(getRegisteredExamCodes())).toEqual(new Set(ALL_QUIZ_EXAM_CODES));});
 for(const {exam,qs,stored,ready,periodCounts} of cases){
  it(`${exam}: preserves exact normalized final data and every source asset`,async()=>{
   const publicPool = await getQuestionsForExam(exam);
   const reviewedIds = new Set(qs.map(q => q.id));
   const initial = qs.filter(q => q.session !== 'eigo-kaiwa');
   expect(runtimeFingerprint(restoreNichimuSourceUrls(initial.map(q => checkedPreviousExplanation(q))))).toBe(exam === 'amateur1' ? integrationOracle.producers.amateur1.reviewedRuntimeSha256 : integrationOracle.producers[exam].normalizedRuntimeSha256);
   if (exam === 'maritime-special1') {
    const english = qs.filter(q => q.session === 'eigo-kaiwa');
    expect(english.map(q => q.id)).toEqual([1, 2, 3, 4, 5].map(n => 'radio21-maritime-special1-2026-06-english-q0' + n));
    expect(english.map(q => q.answer)).toEqual(['ウ', 'ア', 'エ', 'エ', 'ウ']);
   }
   expect(qs).toHaveLength(stored);
   expect(publicPool.filter(q => reviewedIds.has(q.id))).toEqual(qs);
   expect(QUESTIONS_BY_EXAM[exam]).toEqual(publicPool.filter(isPracticeReadyQuestion));
   expect(ALL_EXAM_CODES).not.toContain(exam);
   expect(qs.every(q=>q.exam===exam&&q.year===2026)).toBe(true);
   for(const q of qs){expect(shuffleChoices(q)).toBe(q);expect(usesNumberedChoices(exam)).toBe(true);expect(choiceDisplayLabel(exam,'ア')).toBe('1');for(const url of [...(q.imageUrls??[]),...(q.nativeB?.bankImageUrls??[])])expect(existsSync(path.join(process.cwd(),'public',url.slice(1)))).toBe(true);}
  });
  it(`${exam}: shows only practice-ready totals and published past-paper scope`,()=>{
   const pool = getQuestionsByExamStrict(exam);
   const reviewedIds = new Set(qs.map(q => q.id));
   const reviewed = pool.filter(q => reviewedIds.has(q.id));
   expect(reviewed).toHaveLength(ready);
   expect(groupByYearSeason(reviewed).map(g=>g.count).sort((a,b)=>a-b)).toEqual(periodCounts);
   const home=getHomeDirectory().flatMap(d=>[...d.featured,...d.compact]).find(c=>c.key===exam)!;
   expect(home.questionCount).toBe(pool.length);
   expect(home.periodLabel).toBe(`${groupByYearSeason(pool).length}期分`);
   const catalog=getQualificationByExamCode(exam)!;
   expect(catalog.status).toBe('live');
   if (exam === 'amateur1') {
    expect(catalog.reuseSummary).toContain('2026年5月・8月・11月の工学・法規の公表過去問を収録');
    expect(catalog.reuseSummary).toContain('B問題は原問単位で5枠を個別採点');
    expect(catalog.reuseSummary).not.toMatch(/無料|無制限|回数制限/);
   } else {
    expect(catalog.reuseSummary).toContain('無料');
    expect(catalog.reuseSummary).toContain('回数制限なく');
   }
  });
  it(`${exam}: retains source numbering and all ready search results`,async()=>{
   const readyQs=getQuestionsByExamStrict(exam);
   expect(new Set(qs.map(questionPagePath)).size).toBe(stored);
   const hits:{id:string}[]=[];
   for(let offset=0;offset<readyQs.length;offset+=60){
    const res=await searchGET(new Request(`http://localhost/api/search/questions?exam=${exam}&limit=60&offset=${offset}`));
    expect(res.status).toBe(200);
    const data=await res.json();
    expect(data.total).toBe(readyQs.length);
    hits.push(...data.hits);
   }
   expect(new Set(hits.map(h=>h.id))).toEqual(new Set(readyQs.map(q=>q.id)));
   for(const q of qs){
    const [,,ex,ys,section,qnum]=questionPagePath(q).split('/');
    expect(findQuestionByRoute([...qs],{exam:ex!,yearSeason:ys!,section:section!,qnum:qnum!})?.id).toBe(q.id);
   }
  });
  it(`${exam}: public unauthenticated next API and due review preserve original IDs`,async()=>{for(const q of qs){const res=await nextGET(new Request(`http://localhost/api/questions/next?id=${q.id}&shuffle=1`));expect(res.status).toBe(200);expect(await res.json()).toEqual(q);}const res=await duePOST(new Request('http://localhost/api/review/due',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({exam,historyIds:qs.map(q=>q.id),reviewStore:{},today:'2026-10-15'})}));expect(res.status).toBe(200);const data=await res.json();expect(new Set(data.questions.map((q:{id:string})=>q.id))).toEqual(new Set(qs.filter(isPracticeReadyQuestion).map(q=>q.id)));});
 }
 it('includes the reviewed A-19 in load, ID lookup, sitemap, server subject pools and explicit history pool',async()=>{
  expect(getAllQuestions().some(q=>q.id===reviewedA19)).toBe(true);
  expect(getQuestionById(reviewedA19)?.answer).toBe('ア');
  expect(getIndexableQuestions().some(q=>q.id===reviewedA19)).toBe(true);
  expect(getSitemapQuestions().some(q=>q.id===reviewedA19)).toBe(true);
  const readyQs = getQuestionsByExamStrict('amateur1');
  expect(getSitemapQuestions().filter(q=>q.exam==='amateur1')).toEqual(readyQs);
  expect(await getExplicitPoolIds([reviewedA19,am[0]!.id].join(','))).toEqual([reviewedA19,am[0]!.id]);
  for(const session of ['houki','kogaku'] as const){
   expect(new Set(await getPoolIds({exam:'amateur1',session,mode:'random'}))).toEqual(new Set(readyQs.filter(q=>q.session===session).map(q=>q.id)));
  }
 });
 it('retains all22 amateur native originals and110 cells with perfect/partial/empty/repeated candidate semantics',()=>{const bs=am.filter(q=>q.nativeB);expect(bs).toHaveLength(22);let perfect=0,partial=0;for(const q of bs){const b=q.nativeB!;const a=Object.fromEntries(b.slots.map(s=>[s.label,s.answer]));perfect+=gradeNativeB(b,a).correctSlots;delete a[b.slots[0]!.label];partial+=gradeNativeB(b,a).correctSlots;expect(gradeNativeB(b,{}).slotResults.every(r=>r.status==='unanswered')).toBe(true);expect(gradeNativeB(b,Object.fromEntries(b.slots.map(s=>[s.label,b.candidates[0]!.id]))).slotResults.every(r=>r.status!=='invalid')).toBe(true);}expect(perfect).toBe(110);expect(partial).toBe(88);expect(sea.every(q=>q.type==='multiple-choice')).toBe(true);});
});
