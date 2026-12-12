import { ALL_QUIZ_EXAM_CODES } from "@/lib/exam-config";
import int8RuntimePins from "./fixtures/int8-runtime-pins.json";
import { loadAdditionalPapers } from "@/data/questions/additional-papers";
import figureUpdates from "./fixtures/updated-radio-figures.json";
import { restoreNichimuSourceText, restoreNichimuSourceUrls } from "./fixtures/nichimu-archive";
import { integrationOracle, runtimeFingerprint, normalizedTextSha256, repositoryTextSha256, sourceFilesUnder } from './fixtures/native-integration-oracle';
import { describe,expect,it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { AVIATION_COMM_QUESTIONS as questions } from '@/data/questions/aviation-comm';
import { ALL_QUESTIONS,QUESTIONS_BY_EXAM } from '@/data/questions';
import { RIKU_TECH1_QUESTIONS } from '@/data/questions/riku-tech1';
import { MARITIME4_QUESTIONS } from '@/data/questions/maritime4';
import { LAND_SPECIAL1_QUESTIONS } from '@/data/questions/land-special1';
import { getQuestionsForExam,getRegisteredExamCodes } from '@/lib/questions/get-questions';
import { isPracticeReadyQuestion,shuffleChoices } from '@/lib/questions/filter';
import { gradeNativeB } from '@/lib/questions/native-b';
import { questionPagePath,findQuestionByRoute,parseQuestionRoute } from '@/lib/seo/question-url';
import { choiceDisplayLabel,questionNumberLabel,usesNumberedChoices } from '@/lib/questions/display';
import { getQuestionsByExamStrict,groupByYearSeason } from '@/lib/seo/exam-meta';
import { getQualificationByExamCode } from '@/lib/qualifications/catalog';
import { EXAM_CONFIGS,ALL_EXAM_CODES } from '@/lib/exam-config';
import { defaultPracticeSession } from '@/lib/questions/practice-session';
import { GET as nextGET } from '@/app/api/questions/next/route';
import { GET as searchGET } from '@/app/api/search/questions/route';
import { POST as duePOST } from '@/app/api/review/due/route';
import { buildQuestionJsonLd } from '@/lib/seo/question-jsonld';
import { getHomeDirectory } from '@/lib/home/home-directory';
import { tsuginoScheduleUrl,tsuginoLearningUrl } from '@/lib/tsugino-qualification';
const revisedRuntimeSha256 = 'f94e0a44837c0a3256a4c442efe854bb6754605769a6bfb4f174312b63ef78ad';
const revisedSourcePins: Readonly<Record<string, string>> = {
  "data/questions/land-special1/2026-june-houki.json": "99433da8059c40e7fb41e7285ad8055b657887735a58020082ec6b4f86324feb",
  "data/questions/land-special1/2026-june-kogaku.json": "647ccb7d40989d34cb06dbc9c60a142f091e6b99322a7133edefb9e8cf4163c7",
  "data/questions/maritime4/two-sittings.json": "0a424a7bd13a94a7ddfd80c58036d19091523848849a6ca447631a2f5ca84646",
  "data/questions/riku-tech1/2026-july-kiso.json": "803b9935d28b5612fff878b7900988999416afd492049201058eadefdf008b96"
};
const exam='aviation-comm';
const revisedFigures: Record<string, string[]> = figureUpdates;
const addedEnglish = loadAdditionalPapers(exam)!.filter(q => q.year === 2026 && q.season === "august" && q.session === "eigo-hikki");
const expected2026 = [...questions, ...addedEnglish];
const isReviewedPaper = (q: (typeof questions)[number]) => q.year === 2026 &&
  (q.season === 'february' || q.season === 'august');

describe('aviation communication exam integration',()=>{
 it('registers 75 ready originals through eager/lazy/strict/home without changing the IPA-only list',async()=>{
  expect(questions).toHaveLength(75);expect(new Set(questions.map(q=>q.id)).size).toBe(75);
  expect(new Set(getRegisteredExamCodes())).toEqual(new Set(ALL_QUIZ_EXAM_CODES));expect(getRegisteredExamCodes()).toContain(exam);expect(ALL_EXAM_CODES).not.toContain(exam);
  const publicPool = await getQuestionsForExam(exam);
  expect(addedEnglish.map(q => q.qNumber).sort((a,b) => a-b)).toEqual(Array.from({length:24},(_,i)=>i+1));
  expect(publicPool.filter(isReviewedPaper)).toEqual(expected2026);
  expect(QUESTIONS_BY_EXAM[exam]).toEqual(publicPool);
  expect(ALL_QUESTIONS.filter(q=>q.exam===exam)).toEqual(publicPool);
  expect(getQuestionsByExamStrict(exam)).toEqual(publicPool);
  expect(questions.every(isPracticeReadyQuestion)).toBe(true);
  const home=getHomeDirectory().flatMap(d=>[...d.featured,...d.compact]).find(q=>q.key===exam)!;
  expect(home.questionCount).toBe(publicPool.filter(isPracticeReadyQuestion).length);
  expect(home.periodLabel).toBe(`${groupByYearSeason(publicPool).length}期分`);
  expect(home.href).toBe('/aviation-comm');
 });
 it('preserves the written papers, original A/B numbering and August conversation questions',()=>{
  expect(EXAM_CONFIGS[exam].sessions.filter(s=>s.session==='kogaku'||s.session==='houki').map(s=>s.expectedQuestions)).toEqual([14,20]);expect(defaultPracticeSession(exam)).toBe('houki');expect(groupByYearSeason(questions).map(g=>g.count)).toEqual([41,34]);
  for(const season of ['february','august'])for(const session of ['kogaku','houki']){
   const qs=questions.filter(q=>q.season===season&&q.session===session);expect(qs.length).toBe(session==='kogaku'?14:20);
   expect(qs.filter(q=>q.part==='a').map(q=>q.qNumber)).toEqual(Array.from({length:session==='kogaku'?10:14},(_,i)=>i+1));
   expect(qs.filter(q=>q.part==='b').map(q=>q.qNumber)).toEqual(Array.from({length:session==='kogaku'?4:6},(_,i)=>i+1));
  }
  const catalog=getQualificationByExamCode(exam)!;expect(catalog.status).toBe('live');expect(catalog.reuseSummary).toContain('2026年8月期の英会話7問');expect(catalog.reuseSummary).toContain('無料で回数制限なく');expect(questions.every(q=>q.year===2026&&['february','august'].includes(q.season))).toBe(true);
 });
 it('keeps all 99 canonical routes and search hits including A/B parts distinct',async()=>{
  expect(new Set(expected2026.map(questionPagePath)).size).toBe(99);
  const hits=[];
  for(const offset of [0,60]){const res=await searchGET(new Request(`http://localhost/api/search/questions?exam=${exam}&year=2026&limit=60&offset=${offset}`));expect(res.status).toBe(200);const data=await res.json();expect(data.total).toBe(99);hits.push(...data.hits);}
  expect(hits).toHaveLength(99);
  expect(new Set(hits.map(hit => hit.id))).toEqual(new Set(expected2026.map(q => q.id)));
  for (const hit of hits) {
   const [,,exam,yearSeason,section,qnum] = questionPagePath(hit).split('/');
   const params = {exam, yearSeason, section, qnum};
   expect(parseQuestionRoute(params)).not.toBeNull();
   expect(findQuestionByRoute(expected2026, params)?.id).toBe(hit.id);
   if (hit.session === 'eigo-kaiwa' || hit.session === 'eigo-hikki') expect(hit.part).toBeUndefined();
   else expect(['a','b']).toContain(hit.part);
  }
  for(const season of ['february','august'])for(const session of ['kogaku','houki']){const res=await searchGET(new Request(`http://localhost/api/search/questions?exam=${exam}&year=2026&season=${season}&session=${session}&limit=60`));expect(res.status).toBe(200);expect((await res.json()).total).toBe(session==='kogaku'?14:20);}
 });
 it('normalizes native20 originals and100 cells, retains candidate reuse and partial/empty grades',()=>{
  const native=questions.filter(q=>q.nativeB);expect(native).toHaveLength(20);expect(questions.filter(q=>q.type==='multiple-choice')).toHaveLength(55);expect(native.filter(q=>q.nativeB!.mode==='binary')).toHaveLength(8);expect(native.filter(q=>q.nativeB!.mode==='shared-bank')).toHaveLength(12);
  let perfect=0,partial=0;
  for(const q of native){const b=q.nativeB!;expect(q.answer).toBe('');expect(q.choices).toBeUndefined();expect(questionNumberLabel(q)).toBe(b.officialLabel);const selected=Object.fromEntries(b.slots.map(s=>[s.label,s.answer]));perfect+=gradeNativeB(b,selected).correctSlots;delete selected[b.slots[0]!.label];const grade=gradeNativeB(b,selected);expect(grade.slotResults[0]!.status).toBe('unanswered');partial+=grade.correctSlots;expect(gradeNativeB(b,{}).slotResults.every(s=>s.status==='unanswered')).toBe(true);const same=Object.fromEntries(b.slots.map(s=>[s.label,b.candidates[0]!.id]));expect(gradeNativeB(b,same).slotResults.every(s=>s.status!=='invalid')).toBe(true);}
  expect(perfect).toBe(100);expect(partial).toBe(80);expect(questions.reduce((n,q)=>n+(q.nativeB?.slots.length??1),0)).toBe(155);
 });
 it('serves every original without authentication and retains native20 due-review IDs',async()=>{
  for(const q of questions){const res=await nextGET(new Request(`http://localhost/api/questions/next?id=${q.id}&shuffle=1`));expect(res.status).toBe(200);expect(await res.json()).toEqual(q);}
  for(let n=0;n<3;n++){const res=await nextGET(new Request(`http://localhost/api/questions/next?id=${questions[0]!.id}`));expect(res.status).toBe(200);}
  const native=questions.filter(q=>q.nativeB);const res=await duePOST(new Request('http://localhost/api/review/due',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({exam,historyIds:native.map(q=>q.id),reviewStore:{},today:'2026-10-15'})}));expect(res.status).toBe(200);const data=await res.json();expect(data.questions).toHaveLength(20);expect(new Set(data.questions.map((q:{id:string})=>q.id))).toEqual(new Set(native.map(q=>q.id)));
 });
 it('keeps official numbered choice order, all50 crop assets and Nichimu attribution for the existing license alias',()=>{
  const assets=new Set<string>();
  for (const q of questions) {
   expect(usesNumberedChoices(q.exam)).toBe(true);
   expect(choiceDisplayLabel(q.exam, 'ア')).toBe('1');
   expect(shuffleChoices(q)).toBe(q);
   if (q.session === 'eigo-kaiwa') {
    expect(q.sourceArchiveUrl).toBeTruthy();
    expect(isPracticeReadyQuestion(q)).toBe(true);
   } else {
    expect(q.needsReview).toBe(false);
    const expected = revisedFigures[q.id];
    if (expected) expect(q.imageUrls ?? [], q.id).toEqual(expected);
    else expect(q.imageUrls, q.id).toHaveLength(1);
   }
   for (const url of q.imageUrls ?? []) {
    expect(existsSync(path.join(process.cwd(), 'public', url.slice(1)))).toBe(true);
    assets.add(url);
   }
   const ld = buildQuestionJsonLd({question:q, pageUrlAbs:`https://www.kakomon-ai.jp${questionPagePath(q)}`, title:'航空無線通信士', lastUpdatedISO:'2026-10-15'})['@graph'][0] as {creator:{name:string};license:string};
   expect(ld.creator.name).toContain('日本無線協会');
   expect(ld.license).toBe('https://www.nichimu.or.jp/kshiken/siken/index.html');
  }
  expect(assets.size).toBe(50);
 });
 it('links the existing qualification calendar and learning hub without inventing an exam date',()=>{expect(tsuginoScheduleUrl(exam)).toBe('https://tsugino-shikaku.jp/shikaku/radio-koku');expect(tsuginoLearningUrl(exam)).toBe('https://tsugino-shikaku.jp/learn/radio-koku');});
 it('grades native answers and records progress while keeping generated questions retired',()=>{
  const player=readFileSync(path.join(process.cwd(),'components/quiz/QuizPlayer.tsx'),'utf8');
  expect(player).not.toContain('twitter.com/intent/tweet');
  expect(player).toContain('NativeQuestionGate');
  expect(player).toContain('gradeNativeB(question.nativeB, selections)');
  expect(player).toContain('commitAnswer(serializeNativeBSelections(question.nativeB, selections), result.isCorrect');
  const answerHandler=player.slice(player.indexOf('  const commitAnswer ='), player.indexOf('  const onNativeBAnswer =')).replace(/\r\n/g,'\n');
  const journeyObservation='      observeJourney({ qualification: question.exam, answer: true });\n';
  expect(answerHandler.split(journeyObservation)).toHaveLength(2);
  expect(answerHandler).toContain('recordStudyReward(');
  expect(answerHandler).toContain('history.record(');
  expect(player).not.toContain('ExamNoteGuide');
  expect(player).not.toContain('GenerateSimilar');
  expect(player).not.toContain('/api/generate-question');
 });
 it('retains all 338 original runtime records and verifies the archived PDFs',()=>{
  const oracle=integrationOracle.aviation338;
  const current=[...RIKU_TECH1_QUESTIONS,...MARITIME4_QUESTIONS,...LAND_SPECIAL1_QUESTIONS];
  const ordered=[...current].sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
  expect(current).toHaveLength(oracle.originalCount);
  expect(runtimeFingerprint(restoreNichimuSourceUrls(ordered))).toBe(revisedRuntimeSha256);
  expect(sourceFilesUnder(oracle.sourceRoots)).toEqual(expect.arrayContaining(
    oracle.files.filter(pin=>oracle.sourceRoots.some(root=>pin.path.startsWith(root+'/'))).map(pin=>pin.path),
  ));
  for(const pin of oracle.files){
   if (pin.path === 'components/quiz/QuestionAnswerCard.tsx' || pin.path === 'components/quiz/stream/StreamQuizPlayer.tsx') {
    const player = readFileSync(path.join(process.cwd(), pin.path), 'utf8');
    expect(player, pin.path).toContain('gradeNativeB(question.nativeB, selections)');
    expect(player, pin.path).toContain('serializeNativeBSelections(question.nativeB, selections)');
    continue;
   }
   const measured=pin.path.endsWith('.json')
    ? normalizedTextSha256(restoreNichimuSourceText(readFileSync(path.join(process.cwd(),pin.path),'utf8')))
    : repositoryTextSha256(pin.path);
   expect(measured,pin.path).toBe(revisedSourcePins[pin.path] ?? (int8RuntimePins as Readonly<Record<string, string>>)[pin.path] ?? pin.sha256);
  }
 });
});
