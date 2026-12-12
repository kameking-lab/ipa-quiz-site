import { describe,it,expect,vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import YearPage,{generateMetadata as yearMetadata} from '@/app/modes/year/page';
import TopicPage,{generateMetadata as topicMetadata} from '@/app/modes/topic/page';
import StreamPage from '@/app/quiz/stream/page';
import PaperPage from '@/app/[exam]/[yearSeason]/page';
import HubPage,{generateMetadata as hubMetadata} from '@/app/[exam]/page';
import QuestionPage,{generateMetadata as detailMetadata,generateStaticParams as detailParams} from '@/app/q/[exam]/[yearSeason]/[section]/[qnum]/page';
import { RIKU_TECH2_QUESTIONS as riku } from '@/data/questions/riku-tech2';
import { AMATEUR2_QUESTIONS as am2 } from '@/data/questions/amateur2';
import { MARITIME_RADAR_QUESTIONS as radar } from '@/data/questions/maritime-radar';
import { AMATEUR1_QUESTIONS as am } from '@/data/questions/amateur1';
import { isPracticeReadyQuestion } from '@/lib/questions/filter';
import { PLAN_OFFER } from '@/lib/billing/plan-offer';
import { getQuestionsForExam } from '@/lib/questions/get-questions';
import { questionPagePath } from '@/lib/seo/question-url';
vi.mock('next/dynamic',()=>({default:()=>()=>null}));
vi.mock('next/navigation',()=>({useSearchParams:()=>new URLSearchParams(),usePathname:()=>'/quiz/stream',useRouter:()=>({push:vi.fn(),replace:vi.fn()}),notFound:()=>{throw Error('NOT_FOUND');},redirect:()=>{throw Error('REDIRECT');}}));
vi.mock('@/lib/posthog',()=>({posthogCapture:vi.fn()}));
function pool(n:unknown):unknown[]|undefined{if(Array.isArray(n)){for(const c of n){const p=pool(c);if(p)return p;}}if(n&&typeof n==='object'&&'props' in n){const p=(n as {props:{pool?:unknown[];children?:unknown}}).props;if(Array.isArray(p.pool))return p.pool;return pool(p.children);}return undefined;}
const cases=[{exam:'riku-tech2',name:'第二級陸上無線技術士',qs:riku,months:['january','july'],counts:[94,95],sessions:['houki','kiso','kogaku-a','kogaku-b']},{exam:'amateur2',name:'第二級アマチュア無線技士',qs:am2,months:['may','august'],counts:[55,55],sessions:['houki','kogaku']},{exam:'maritime-radar',name:'レーダー級海上特殊無線技士',qs:radar,months:['february','june'],counts:[24,24],sessions:['houki','kogaku']}] as const;
describe('new three qualifications actual page consumers',()=>{
 it('describes general1 coverage and the daily free allowance in search metadata', async () => {
  const metadata = await hubMetadata({ params: Promise.resolve({ exam: 'general1' }) });
  const count = (await getQuestionsForExam('general1')).filter(isPracticeReadyQuestion).length;
  expect(metadata.description).toContain(`${count.toLocaleString('ja-JP')}問収録`);
  expect(metadata.description).toContain('英語筆記は一部収録');
  expect(metadata.description).toContain(`1日${PLAN_OFFER.freeDaily}問まで無料`);
  expect(metadata.description).not.toMatch(/無制限|回数制限|無料.*無料/);
 });
 it('publishes the reviewed amateur questions and keeps the held B-5 detail out of the index', async () => {
  const paths = new Set((await detailParams()).map(p => `/q/${p.exam}/${p.yearSeason}/${p.section}/${p.qnum}`));
  for (const id of ['radio21-amateur1-2026-05-kogaku-q19', 'radio21-amateur2-2026-05-kogaku-q17']) {
   const question = [...am, ...am2].find(q => q.id === id)!;
   const url = questionPagePath(question);
   const [,,exam,yearSeason,section,qnum] = url.split('/');
   const input = { params: Promise.resolve({ exam: exam!, yearSeason: yearSeason!, section: section!, qnum: qnum! }) };
   // Published detail pages are rendered on demand.
   const html = renderToStaticMarkup(await QuestionPage(input));
   expect(html).toContain(question.question.split('\n')[0]);
   const meta = await detailMetadata(input);
   expect(meta.alternates?.canonical).toBe(url);
   expect(meta.robots).toEqual({ index: true, follow: true });
  }
  const held = riku.find(q => q.id === 'radio21-riku-tech2-2026-01-kogaku-b-q25')!;
  const url = questionPagePath(held);
  expect(paths.has(url)).toBe(false);
  const [,,exam,yearSeason,section,qnum] = url.split('/');
  const input = { params: Promise.resolve({ exam: exam!, yearSeason: yearSeason!, section: section!, qnum: qnum! }) };
  await expect(QuestionPage(input)).rejects.toThrow('NOT_FOUND');
  const meta = await detailMetadata(input);
  expect(meta.robots).toEqual({ index: false, follow: false });
 });
 for(const c of cases){
  for (const [name, page] of [['year', YearPage], ['topic', TopicPage], ['stream', StreamPage]] as const) {
   it(`${c.exam}: real ${name} headings and selected pools never fall back to AP`, async () => {
    const questions = await getQuestionsForExam(c.exam);
    for (const session of c.sessions) {
     const element = await page({ searchParams: Promise.resolve({ exam: c.exam, session }) });
     const html = renderToStaticMarkup(element);
     const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.replace(/<[^>]*>/g, '');
     expect(heading).toContain(c.name);
     expect(heading).not.toContain('応用情報');
     expect(html).toContain(`exam=${c.exam}`);
     if (name === 'stream') {
      const eligibleIds = new Set(questions.filter(q => q.session === session && isPracticeReadyQuestion(q)).map(q => q.id));
      const ids = (pool(element) as typeof am).map(q => q.id);
      expect(ids).toHaveLength(Math.min(60, eligibleIds.size));
      expect(new Set(ids).size).toBe(ids.length);
      expect(ids.every(id => eligibleIds.has(id))).toBe(true);
     }
    }
   });
  }
  it(`${c.exam}: hub, annual papers and metadata retain correct qualification and ready counts`,async()=>{const hub=renderToStaticMarkup(await HubPage({params:Promise.resolve({exam:c.exam})}));expect(hub).toContain(c.name);for(let i=0;i<2;i++){const html=renderToStaticMarkup(await PaperPage({params:Promise.resolve({exam:c.exam,yearSeason:`2026-${c.months[i]}`})}));expect(html).toContain(c.name);expect(html).toContain(String(c.counts[i]));}for(const [mode,fn] of [['year',yearMetadata],['topic',topicMetadata]] as const){const m=await fn({searchParams:Promise.resolve({exam:c.exam})});expect(m.title).toContain(c.name);expect(m.alternates?.canonical).toBe(`/modes/${mode}?exam=${c.exam}`);}});
  it(`${c.exam}: ready question detail renders actual original`,async()=>{const q=c.qs.find(q=>q.nativeB&&isPracticeReadyQuestion(q))??c.qs[0]!;const [,,exam,yearSeason,section,qnum]=questionPagePath(q).split('/');const html=renderToStaticMarkup(await QuestionPage({params:Promise.resolve({exam:exam!,yearSeason:yearSeason!,section:section!,qnum:qnum!})}));expect(html).toContain(c.name);if(q.nativeB)expect((html.match(/<select /g)??[]).length).toBe(5);});
 }
});
