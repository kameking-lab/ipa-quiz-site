import type { Metadata } from "next";
import { practiceGateEnabled } from "@/lib/billing/practice-access";
import { SAFETY_FREQUENCY_EXAM } from "@/lib/frequency/config";
import { getLibraryFrequencyMode } from "@/lib/frequency/library";
import { ordinaryFrequencyModes } from "@/lib/frequency/pool";
import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import { quizPoolRevision } from "@/lib/questions/quiz-pool-build";
import { quizPoolBootstrapScript } from "./pool-bootstrap";
import { QuizFromUrl } from "./QuizFromUrl";

// /quiz is the interactive quiz player (app shell), not an SEO landing.
// next.config.ts 308-redirects bare /quiz to "/" (no `mode` query), so the
// previous `canonical:/quiz` + `index:true` pair was self-defeating: Google
// resolved the declared canonical, followed the 308 to "/", and consolidated
// every /quiz?mode=… page's signals into the homepage anyway — while `index:
// true` was dead (Google cannot index a URL that 308s). The /q/* static pages
// are the indexable surface for question content; this player URL is for
// human/agent navigation only.
//
// Honest signals now: noindex (do not try to index this URL) + follow (let
// link equity flow out to the real content) + canonical:"/" (match the 308
// destination so signals consolidate where they actually land, instead of
// pointing Google at a URL that redirects away).
export const metadata: Metadata = {
  title: "クイズ — 過去問演習",
  description:
    "IPA情報処理技術者試験とFP2級・FP3級の公式公開過去問をランダム・年度別・分野別・復習・未回答・苦手の6モードで演習。AIコパイロットが各選択肢を解説します。",
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default function QuizPage() {
  const revision = quizPoolRevision();
  const frequencyModes = ordinaryFrequencyModes();
  const library = getLibraryFrequencyMode();
  if (library) frequencyModes[SAFETY_FREQUENCY_EXAM] = library.entry.revision;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: quizPoolBootstrapScript(revision, frequencyModes) }} />
      <QuizFromUrl revision={revision} frequencyModes={frequencyModes} billingGateEnabled={practiceGateEnabled()} strictContentGate={strictContentGateEnabled()} />
    </>
  );
}
