"use client";

import { QuestionDiscoveryLinks } from "@/components/analytics/QuestionDiscoveryLinks";
import Link from "@/components/navigation/SiteLink";
import { KISHO_CURRENT_SOURCE_URLS } from "@/lib/kisho-source-urls";
import { useEffect, useMemo, useRef, useState } from "react";

import { KISHO_STUDY_DRAFT_KEY, parseKishoDraft, serializeKishoDraft } from "@/lib/kisho-study-drafts";
import type { ImageAsset, ImageResolver, PageReference, PrivateQuestion } from "@/lib/kisho-private/types";

type ReaderQuestion = Pick<PrivateQuestion, "raw" | "source" | "fields">;
interface Props { resolvePrivateImage: ImageResolver; initialQuestionId: string; questions: readonly ReaderQuestion[]; assets: ReadonlyMap<string, ImageAsset> }
const textStyle = { whiteSpace: "pre-wrap" as const, overflowWrap: "anywhere" as const };
const sectionName = { ippan: "学科一般", senmon: "学科専門", pm1: "実技1", pm2: "実技2" } as const;
const recentRounds = [65, 66] as const;

// Keep client-side moves working when storage is unavailable.
let inMemoryDraft: string | undefined;

function ImagePages({ pages, resolver, title, assets }: { pages: readonly PageReference[]; resolver: ImageResolver; title: string; assets: ReadonlyMap<string, ImageAsset> }) {
  const [failedAssetIds, setFailedAssetIds] = useState<string[]>([]);
  const unique = [...new Map(pages.map((page) => [page.assetId, page])).values()];
  return <div className="space-y-4">{unique.map((page) => {
    const asset = assets.get(page.assetId);
    if (!asset) return <p key={page.assetId} role="alert">画像参照が見つかりません: {page.assetId}</p>;
    let src = "";
    try { src = resolver(asset); }
    catch { return <p key={page.assetId} role="alert">ローカル画像を読み込めません: {page.assetId}</p>; }
    if (failedAssetIds.includes(page.assetId)) return <p key={page.assetId} role="alert">画像を表示できません: {page.assetId}</p>;
    return <figure key={page.assetId} className="rounded border p-2">
      <div role="region" aria-label={`${title} PDF ${page.physicalPage}頁の拡大表示`} tabIndex={0} className="overflow-auto">
        {/* Private data/blob bytes only; native size keeps dense weather charts legible when scrolled. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={`${title}、PDF ${page.physicalPage}頁`} width={asset.width} height={asset.height}
          onError={() => setFailedAssetIds((before) => [...before, page.assetId])}
          style={{ width: "auto", maxWidth: "none", height: "auto", minWidth: Math.min(asset.width, 850) }} />
      </div>
      <figcaption className="text-sm">{title} / PDF {page.physicalPage}頁 / 原寸 {asset.width}×{asset.height}px。横スクロールで細部を確認できます。</figcaption>
    </figure>;
  })}</div>;
}

function ExtraImage({ asset, resolver }: { asset: ImageAsset; resolver: ImageResolver }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <p role="alert">解答図を表示できません: {asset.assetId}</p>;
  let src = "";
  try { src = resolver(asset); }
  catch { return <p role="alert">図を読み込めません: {asset.assetId}</p>; }
  return <figure className="rounded border p-2"><div role="region" aria-label="解答図の拡大表示" tabIndex={0} className="overflow-auto">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={src} alt="公式解答例の作図" width={asset.width} height={asset.height} onError={() => setFailed(true)} style={{ width: "auto", maxWidth: "none", height: "auto" }} />
  </div><figcaption>公式解答例の作図 / {asset.width}×{asset.height}px</figcaption></figure>;
}

/** Study view consumes only the sanitized public delivery projection. */
export function KishoReader({ resolvePrivateImage, initialQuestionId, questions, assets }: Props) {
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [writtenAnswers, setWrittenAnswers] = useState<Record<string, string>>({});
  const [reviewedFields, setReviewedFields] = useState<string[]>([]);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [saveStatus, setSaveStatus] = useState("");
  const [draftLoaded, setDraftLoaded] = useState(false);
  const draftChanged = useRef(false);
  useEffect(() => {
    try {
      const draft = parseKishoDraft(inMemoryDraft ?? localStorage.getItem(KISHO_STUDY_DRAFT_KEY));
      setSelections(draft.selections); setWrittenAnswers(draft.writtenAnswers); setReviewedFields(draft.reviewedFields);
    } catch { setSaveStatus("このブラウザでは下書きを読み込めません。"); }
    finally { setDraftLoaded(true); }
  }, []);
  const activeIndex = questions.findIndex((item) => item.raw.id === initialQuestionId);
  const active = questions[activeIndex]!;
  const recentQuestions = questions.filter(({ source }) => source.round === 65 || source.round === 66);
  const recentAcademic = recentQuestions.filter(({ raw }) => raw.type === "multiple-choice").length;
  const answerFields = questions.reduce((total, { fields }) => total + fields.length, 0);
  const academicChoiceLabel = (symbol: string) => {
    const index = Object.keys(active.raw.choices ?? {}).indexOf(symbol);
    return ["①", "②", "③", "④", "⑤"][index] ?? symbol;
  };
  const answered = useMemo(() => questions.filter((item) => item.raw.type === "multiple-choice"
    ? Boolean(selections[item.raw.id]) : item.fields.some(({ raw }) => Boolean(writtenAnswers[`${raw.questionId}/${raw.field}`]?.trim()))).length,
  [questions, selections, writtenAnswers]);
  const persistDraft = () => {
    const serialized = serializeKishoDraft(selections, writtenAnswers, reviewedFields);
    try {
      localStorage.setItem(KISHO_STUDY_DRAFT_KEY, serialized);
      inMemoryDraft = undefined;
      draftChanged.current = false;
      return true;
    } catch {
      inMemoryDraft = serialized;
      return false;
    }
  };
  const save = () => setSaveStatus(persistDraft()
    ? "このブラウザに下書きと照合済み印を保存しました。"
    : "保存できません。ブラウザのローカル保存設定を確認してください。");
  const saveBeforeNavigation = () => { if (draftChanged.current) persistDraft(); };
  const neighborLink = (question: ReaderQuestion | undefined, label: string) => question
    ? <Link href={`/kisho/study/${question.raw.id}`} prefetch={false} onClick={saveBeforeNavigation} className="rounded border p-2">{label}</Link>
    : <button type="button" className="rounded border p-2" disabled>{label}</button>;
  return <main data-study-ready={draftLoaded} className="mx-auto max-w-7xl space-y-6 p-4">
    <h1 className="text-2xl font-bold">気象予報士 過去問演習</h1>
    <p>第65・66回の内訳は学科{recentAcademic}問・実技{recentQuestions.length - recentAcademic}問。全収録は{questions.length}原問、実技{answerFields}回答欄。</p>
    <p aria-live="polite">入力済み {answered}/{questions.length}問 / 実技照合済み {reviewedFields.length}/{answerFields}欄</p>
    <nav aria-label={`第65・66回の${recentQuestions.length}問に移動`}>
      <QuestionDiscoveryLinks variant="kisho_study" className="space-y-3">{recentRounds.map((round) => <div key={round}>
      <h2 className="font-semibold">第{round}回</h2>
      {(["ippan", "senmon", "pm1", "pm2"] as const).map((session) => <div key={session} className="my-2">
        <span className="mr-2">{sectionName[session]}</span>
        <div className="inline-flex flex-wrap gap-1">{recentQuestions.filter((item) => item.source.round === round && item.raw.session === session)
          .map((item) => <Link key={item.raw.id} href={`/kisho/study/${item.raw.id}`} prefetch={false}
            aria-label={`第${round}回 ${sectionName[session]} 問${item.raw.qNumber}`} aria-current={initialQuestionId === item.raw.id ? "page" : undefined}
            onClick={saveBeforeNavigation} className={`rounded border px-2 py-1 ${initialQuestionId === item.raw.id ? "font-bold ring-2" : ""}`}>
            問{item.raw.qNumber}{selections[item.raw.id] || item.fields.some(({ raw }) => writtenAnswers[`${raw.questionId}/${raw.field}`]?.trim()) ? " ✓" : ""}
          </Link>)}</div>
      </div>)}</div>)}</QuestionDiscoveryLinks>
    </nav>
    <section className="space-y-4" aria-label="選択中の原問" data-question-id={active.raw.id}>
      <h2 className="text-xl font-semibold">第{active.source.round}回 {sectionName[active.raw.session]} 問{active.raw.qNumber}</h2>
      <p style={textStyle}>{active.raw.question}</p>
      <details><summary>原典問題・図表（拡大表示）</summary>
        <ImagePages pages={[...active.source.questionPages, ...active.source.figurePages]} resolver={resolvePrivateImage} assets={assets} title="原典問題・図表" />
      </details>
      {active.raw.type === "multiple-choice" ? <section className="space-y-3" aria-label="学科の選択と判定">
        <fieldset disabled={!draftLoaded}><legend className="font-semibold">選択肢</legend>{Object.entries(active.raw.choices ?? {}).map(([symbol, label]) => <label key={symbol} className="block rounded border p-2">
          <input type="radio" name={active.raw.id} value={symbol} checked={selections[active.raw.id] === symbol}
            onChange={() => { draftChanged.current = true; setSelections((before) => ({ ...before, [active.raw.id]: symbol })); }} /> {academicChoiceLabel(symbol)} {label}
        </label>)}</fieldset>
        <button type="button" className="rounded border p-2" onClick={() => setRevealed((before) => ({ ...before, [active.raw.id]: true }))}>答え合わせ</button>
        {revealed[active.raw.id] && <div role="status" className="rounded border p-3">
          <strong>{selections[active.raw.id] ? active.raw.answer === selections[active.raw.id] ? "正解" : "不正解" : "選択してください"}</strong>
          <p>正答: {academicChoiceLabel(active.raw.answer ?? "")}</p>
          <p style={textStyle}>{active.raw.explanation}</p>
          {selections[active.raw.id] && <p style={textStyle}>{active.raw.choiceExplanations?.[selections[active.raw.id] ?? ""]}</p>}
          <details><summary>全5肢の理由</summary>{Object.entries(active.raw.choiceExplanations ?? {}).map(([symbol, explanation]) =>
            <p key={symbol} style={textStyle}><strong>{academicChoiceLabel(symbol)}:</strong> {explanation}</p>)}</details>
        </div>}
      </section> : <section aria-label="実技の記述と手動照合" className="space-y-6">
        <p>記述答案は自動採点しません。各欄の例解・理由と公式解答例画像を照合し、自分で照合済みにしてください。</p>
        <details><summary>問題全体の例解・解説・照合基準</summary>
          <p style={textStyle}><strong>例解:</strong> {active.raw.modelAnswer}</p>
          <p style={textStyle}><strong>全体の解説:</strong> {active.raw.explanation}</p>
          <p style={textStyle}><strong>照合基準:</strong> {active.raw.scoringCriteria}</p>
        </details>
        {active.fields.map(({ raw, source }) => {
          const key = `${raw.questionId}/${raw.field}`;
          return <div key={key} data-answer-field-id={key} className="space-y-2 rounded border p-3">
            <label htmlFor={`kisho-${key}`} className="font-semibold">{raw.field} {raw.prompt}</label>
            <textarea id={`kisho-${key}`} rows={3} value={writtenAnswers[key] ?? ""} style={textStyle} disabled={!draftLoaded}
              onChange={(event) => { draftChanged.current = true; setWrittenAnswers((before) => ({ ...before, [key]: event.target.value }));
                setReviewedFields((before) => before.filter((id) => id !== key)); }} className="block w-full rounded border p-2" />
            <details><summary>例解と根拠を見る</summary>
              <p><strong>原稿の例解:</strong> {raw.officialAnswer}</p>
              <p style={textStyle}><strong>理由:</strong> {raw.explanation}</p>
              <p>公式解答例: PDF {source.officialAnswerPages.map((page) => page.physicalPage).join("・")}頁{source.officialAnswerPages.length > 1 ? "（欄ごとの頁を特定せず候補頁を表示）" : ""}</p>
              <ImagePages pages={source.officialAnswerPages} resolver={resolvePrivateImage} assets={assets} title="公式解答例" />
              {source.officialAnswerImageAssetId && assets.get(source.officialAnswerImageAssetId)
                ? <ExtraImage asset={assets.get(source.officialAnswerImageAssetId)!} resolver={resolvePrivateImage} /> : null}
            </details>
            <label><input type="checkbox" checked={reviewedFields.includes(key)} disabled={!draftLoaded || !writtenAnswers[key]?.trim()}
              onChange={(event) => { draftChanged.current = true; setReviewedFields((before) => event.target.checked ? [...before, key] : before.filter((id) => id !== key)); }} /> 手動で照合済み</label>
          </div>;
        })}
      </section>}
      <QuestionDiscoveryLinks variant="kisho_study" className="flex gap-2">
        {neighborLink(questions[activeIndex - 1], "前の問")}
        {neighborLink(questions[activeIndex + 1], "次の問")}
      </QuestionDiscoveryLinks>
    </section>
    <button type="button" className="rounded border p-2" disabled={!draftLoaded} onClick={save}>下書きを保存</button><p role="status">{saveStatus}</p>
    <p>出典：一般財団法人 気象業務支援センター。<a className="underline" href={KISHO_CURRENT_SOURCE_URLS[active.source.round]}>第{active.source.round}回 公式問題・解答例</a>（問題PDF {active.source.questionPages.map(p => p.physicalPage).join("・")}頁／解答例PDF {active.source.officialAnswerPages.map(p => p.physicalPage).join("・")}頁）。画像化・表記整理、解説は学習用の独自作成です。</p>
  </main>;
}
