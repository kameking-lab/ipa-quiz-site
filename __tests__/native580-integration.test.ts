import { ALL_QUIZ_EXAM_CODES } from "@/lib/exam-config";
import { integrationOracle, runtimeFingerprint } from './fixtures/native-integration-oracle';
import { restoreNichimuSourceUrls } from './fixtures/nichimu-archive';
import { checkedPreviousExplanation } from './fixtures/updated-explanations';
import { describe,it,expect } from 'vitest';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { RIKU_TECH2_QUESTIONS as riku } from '@/data/questions/riku-tech2';
import { AMATEUR2_QUESTIONS as am2 } from '@/data/questions/amateur2';
import { MARITIME_RADAR_QUESTIONS as radar } from '@/data/questions/maritime-radar';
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
import { examMetaDescription,getQuestionsByExamStrict,groupByYearSeason } from '@/lib/seo/exam-meta';
import { choiceDisplayLabel,usesNumberedChoices } from '@/lib/questions/display';
import { getHomeDirectory } from '@/lib/home/home-directory';
import { ALL_EXAM_CODES } from '@/lib/exam-config';
import { getQualificationByExamCode } from '@/lib/qualifications/catalog';
import { GET as nextGET } from '@/app/api/questions/next/route';
import { GET as searchGET } from '@/app/api/search/questions/route';
import { POST as duePOST } from '@/app/api/review/due/route';
const heldB5 = 'radio21-riku-tech2-2026-01-kogaku-b-q25';
const reviewedA17 = 'radio21-amateur2-2026-05-kogaku-q17';
const am = AMATEUR1_QUESTIONS.filter(q => q.year === 2026 && (q.season === 'may' || q.season === 'august'));
const all=[...avi,...am,...sea,...riku,...am2,...radar];
const cases = [
  { exam: 'riku-tech2', qs: riku, stored: 190, ready: 189, restored: 190, periodCounts: [94, 95] },
  { exam: 'amateur2', qs: am2, stored: 110, ready: 110, restored: 264, periodCounts: [55, 55] },
  { exam: 'maritime-radar', qs: radar, stored: 48, ready: 48, restored: 0, periodCounts: [24, 24] },
] as const;
describe('595-ready combined candidate integration',()=>{
 it('retains 596 originals/595 ready, one exact HOLD and 1012 raw versus 1007 ready grading cells',()=>{expect(all).toHaveLength(596);expect(new Set(all.map(q=>q.id)).size).toBe(596);const ready=all.filter(isPracticeReadyQuestion);expect(ready).toHaveLength(595);expect(all.filter(q=>!isPracticeReadyQuestion(q)).map(q=>q.id)).toEqual([heldB5]);expect(new Set(getRegisteredExamCodes())).toEqual(new Set(ALL_QUIZ_EXAM_CODES));expect(all.reduce((n,q)=>n+(q.nativeB?.slots.length??1),0)).toBe(1012);expect(ready.reduce((n,q)=>n+(q.nativeB?.slots.length??1),0)).toBe(1007);});
 for(const {exam,qs,stored,ready,restored,periodCounts} of cases){
  const reviewedIds = new Set(qs.map(q => q.id));
  it(`${exam}: preserves exact normalized final data and every source asset`,async()=>{
   const publicPool = await getQuestionsForExam(exam);
   expect(runtimeFingerprint(restoreNichimuSourceUrls(qs.map(q => checkedPreviousExplanation(q))))).toBe(exam === 'amateur2' ? integrationOracle.producers.amateur2.reviewedRuntimeSha256 : integrationOracle.producers[exam].normalizedRuntimeSha256);
   expect(qs).toHaveLength(stored);
   expect(publicPool).toHaveLength(stored + restored);
   expect(publicPool.filter(q => reviewedIds.has(q.id))).toEqual(qs);
   expect(QUESTIONS_BY_EXAM[exam]).toEqual(publicPool.filter(isPracticeReadyQuestion));
   expect(ALL_EXAM_CODES).not.toContain(exam);
   expect(qs.every(q => q.exam === exam && q.year === 2026)).toBe(true);
   for(const q of qs){expect(shuffleChoices(q)).toBe(q);expect(usesNumberedChoices(exam)).toBe(true);expect(choiceDisplayLabel(exam,'ア')).toBe('1');for(const url of [...(q.imageUrls??[]),...(q.nativeB?.bankImageUrls??[])])expect(existsSync(path.join(process.cwd(),'public',url.slice(1)))).toBe(true);}
  });
  it(`${exam}: shows only practice-ready totals and published past-paper scope`, () => {
   const pool = getQuestionsByExamStrict(exam);
   expect(pool).toHaveLength(ready + restored);
   expect(groupByYearSeason(pool.filter(q => reviewedIds.has(q.id))).map(g => g.count).sort((a, b) => a - b)).toEqual(periodCounts);
   const home = getHomeDirectory().flatMap(d => [...d.featured, ...d.compact]).find(c => c.key === exam)!;
   expect(home.questionCount).toBe(ready + restored);
   expect(home.periodLabel).toBe(`${groupByYearSeason(pool).length}期分`);
   const catalog = getQualificationByExamCode(exam)!;
   expect(catalog.status).toBe('live');
   if (exam === 'amateur2') {
    expect(catalog.reuseSummary).toContain('2026年5月・8月の公表過去問を収録');
    expect(catalog.reuseSummary).toContain('B問題は原問単位で5枠を個別採点');
    expect(catalog.reuseSummary).not.toMatch(/無料|無制限|回数制限/);
    const description = examMetaDescription(exam, pool.length);
    expect(description).toContain(`${pool.length}問収録`);
    expect(description).toContain('2026年5月・8月期');
    expect(description).not.toMatch(/無料|無制限|回数制限/);
   } else {
    expect(catalog.reuseSummary).toContain('無料');
    expect(catalog.reuseSummary).toContain('回数制限なく');
   }
  });
  it(`${exam}: retains source numbering and all ready search results without the HOLD`, async () => {
   const readyQs = getQuestionsByExamStrict(exam);
   expect(new Set(qs.map(questionPagePath)).size).toBe(stored);
   const hits: { id: string }[] = [];
   for (let offset = 0; offset < ready + restored; offset += 60) {
    const res = await searchGET(new Request(`http://localhost/api/search/questions?exam=${exam}&limit=60&offset=${offset}`));
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.total).toBe(ready + restored);
    hits.push(...data.hits);
   }
   expect(hits).toHaveLength(ready + restored);
   expect(new Set(hits.map(h => h.id))).toEqual(new Set(readyQs.map(q => q.id)));
   for (const q of qs) {
    const [, , ex, ys, section, qnum] = questionPagePath(q).split('/');
    expect(findQuestionByRoute([...qs], { exam: ex!, yearSeason: ys!, section: section!, qnum: qnum! })?.id).toBe(q.id);
   }
  });
  it(`${exam}: public unauthenticated next API and due review preserve original IDs and protect HOLD`,async()=>{for(const q of qs){const res=await nextGET(new Request(`http://localhost/api/questions/next?id=${q.id}&shuffle=1`));if(q.id===heldB5){expect(res.status).toBe(409);const body=await res.json();expect(body.error).toBe('content_under_review');expect(body.question).toBeUndefined();expect(body.choices).toBeUndefined();expect(body.nativeB).toBeUndefined();expect(res.headers.get('Cache-Control')).toBe('no-store');}else{expect(res.status).toBe(200);expect(await res.json()).toEqual(q);}}const res=await duePOST(new Request('http://localhost/api/review/due',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({exam,historyIds:qs.map(q=>q.id),reviewStore:{},today:'2026-10-15'})}));expect(res.status).toBe(200);const data=await res.json();expect(new Set(data.questions.map((q:{id:string})=>q.id))).toEqual(new Set(qs.filter(isPracticeReadyQuestion).map(q=>q.id)));});
 }
 it('includes the reviewed A-17 in ID lookup and the explicit history pool', async () => {
  expect(getQuestionById(reviewedA17)?.answer).toBe('エ');
  expect(await getExplicitPoolIds([reviewedA17, avi[0]!.id].join(','))).toEqual([reviewedA17, avi[0]!.id]);
 });
 it('excludes the held B-5 from central load, ID lookup, sitemap, server pools and explicit history pools', async () => {
  expect(getAllQuestions().some(q => q.id === heldB5)).toBe(false);
  expect(getQuestionById(heldB5)).toBeUndefined();
  expect(getIndexableQuestions().some(q => q.id === heldB5)).toBe(false);
  expect(getSitemapQuestions().some(q => q.id === heldB5)).toBe(false);
  expect(await getExplicitPoolIds([heldB5, avi[0]!.id].join(','))).toEqual([avi[0]!.id]);
  for (const { exam, ready, restored } of cases) {
   const pool = getQuestionsByExamStrict(exam);
   const sitemap = getSitemapQuestions().filter(q => q.exam === exam);
   expect(sitemap).toHaveLength(ready + restored);
   expect(new Set(sitemap.map(q => q.id))).toEqual(new Set(pool.map(q => q.id)));
   for (const session of new Set(pool.map(q => q.session))) {
    expect(new Set(await getPoolIds({ exam, session, mode: 'random' })))
     .toEqual(new Set(pool.filter(q => q.session === session).map(q => q.id)));
   }
  }
 });
 it('retains104 stored native originals and grades103 ready originals /515 slots with partial, empty and repeated candidates',()=>{const raw=all.filter(q=>q.nativeB);expect(raw).toHaveLength(104);expect(raw.reduce((n,q)=>n+q.nativeB!.slots.length,0)).toBe(520);const bs=raw.filter(isPracticeReadyQuestion);expect(bs).toHaveLength(103);let perfect=0,partial=0;for(const q of bs){const b=q.nativeB!;const a=Object.fromEntries(b.slots.map(s=>[s.label,s.answer]));perfect+=gradeNativeB(b,a).correctSlots;delete a[b.slots[0]!.label];partial+=gradeNativeB(b,a).correctSlots;expect(gradeNativeB(b,{}).slotResults.every(r=>r.status==='unanswered')).toBe(true);expect(gradeNativeB(b,Object.fromEntries(b.slots.map(s=>[s.label,b.candidates[0]!.id]))).slotResults.every(r=>r.status!=='invalid')).toBe(true);}expect(perfect).toBe(515);expect(partial).toBe(412);});
});
